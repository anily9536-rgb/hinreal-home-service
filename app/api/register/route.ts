
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function POST(request: Request) {
  let createdUserId: string | null = null;

  try {
    const {
      fullName,
      username,
      phone,
      password,
      confirmPassword,
    } = await request.json();

    if (
      !fullName?.trim() ||
      !username?.trim() ||
      !phone?.trim() ||
      !password ||
      !confirmPassword
    ) {
      return NextResponse.json(
        { error: "सभी जानकारी भरना जरूरी है।" },
        { status: 400 }
      );
    }

    if (!/^[A-Za-z0-9]{3,20}$/.test(username)) {
      return NextResponse.json(
        { error: "Username 3 से 20 अक्षरों का होना चाहिए।" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password कम से कम 8 अक्षरों का होना चाहिए।" },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "दोनों Password एक जैसे नहीं हैं।" },
        { status: 400 }
      );
    }

    const cleanUsername = username.toLowerCase();
    const email = `${cleanUsername}@auth.realhomeservice.com`;

    const { data: existing, error: lookupError } =
      await supabaseAdmin
        .from("customer_profiles")
        .select("user_id")
        .ilike("username", cleanUsername)
        .maybeSingle();

    if (lookupError) {
      console.error("Username lookup failed:", lookupError);
      return NextResponse.json(
        { error: "Username जाँच नहीं हो पाई।" },
        { status: 500 }
      );
    }

    if (existing) {
      return NextResponse.json(
        { error: "यह Username पहले से इस्तेमाल हो रहा है।" },
        { status: 409 }
      );
    }

    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (authError || !authData.user) {
      console.error("Auth creation failed:", authError);
      return NextResponse.json(
        { error: "Account नहीं बन पाया। दोबारा कोशिश करें।" },
        { status: 400 }
      );
    }

    createdUserId = authData.user.id;

    const { data: insertedProfile, error: profileError } =
      await supabaseAdmin
        .from("customer_profiles")
        .insert({
          user_id: createdUserId,
          username: cleanUsername,
          full_name: fullName.trim(),
          phone: phone.trim(),
        })
        .select("customer_id")
        .maybeSingle();

    if (profileError) {
      console.error("Profile insert failed:", profileError);

      await supabaseAdmin.auth.admin.deleteUser(createdUserId);
      createdUserId = null;

      return NextResponse.json(
        {
          error: "Profile insert failed",
          code: profileError.code,
          message: profileError.message,
          details: profileError.details,
          hint: profileError.hint,
        },
        { status: 400 }
      );
    }

    let customerId = insertedProfile?.customer_id ?? null;

    if (!customerId) {
      const { data: savedProfile, error: verifyError } =
        await supabaseAdmin
          .from("customer_profiles")
          .select("customer_id")
          .eq("user_id", createdUserId)
          .maybeSingle();

      if (verifyError) {
        console.error("Profile verification failed:", verifyError);
      }

      customerId = savedProfile?.customer_id ?? null;
    }

    if (!customerId) {
      console.error(
        "Customer ID missing for user:",
        createdUserId
      );

      return NextResponse.json(
        {
          error: "Customer ID नहीं मिली।",
          message:
            "Profile सेव हुई है, लेकिन Customer ID वापस नहीं मिली।",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: "Registration सफल हुआ।",
        customerId,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Registration API error:", error);

    if (createdUserId) {
      await supabaseAdmin.auth.admin.deleteUser(createdUserId);
    }

    return NextResponse.json(
      { error: "कुछ गड़बड़ हुई। दोबारा कोशिश करें।" },
      { status: 500 }
    );
  }
}
