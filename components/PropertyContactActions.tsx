
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import PropertyEnquiry from "@/components/PropertyEnquiry";

type Props = {
  phone?: string | null;
  propertyId: string;
};

export default function PropertyContactActions({
  phone,
  propertyId,
}: Props) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setLoggedIn(!!data.session);
        setChecked(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setLoggedIn(!!session);
        setChecked(true);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (!checked || !loggedIn) return null;

  return (
    <div style={{ marginTop: 20 }}>
      {phone && (
        <p>
          <strong>Contact:</strong> {phone}
        </p>
      )}

      <PropertyEnquiry propertyId={propertyId} />
    </div>
  );
}
