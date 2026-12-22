import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const key = String(body.license_key || "").trim().toUpperCase();
    const deviceId = String(body.device_id || "web-browser").trim();

    if (!key || !key.startsWith("DIGI-") || key.length < 14) {
      return NextResponse.json(
        { valid: false, error: "Invalid License Key format. Expected DIGI-XXXX-XXXX-XXXX." },
        { status: 400 }
      );
    }

    const limits = key.startsWith("DIGI-BIZ-")
      ? { plan_tier: "business", max_agents: 25, max_contacts: 50000, max_automations: 50, ai_enabled: true }
      : key.startsWith("DIGI-PRO-")
      ? { plan_tier: "pro", max_agents: 10, max_contacts: 10000, max_automations: 15, ai_enabled: true }
      : { plan_tier: "starter", max_agents: 2, max_contacts: 1000, max_automations: 3, ai_enabled: false };

    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (serviceKey && supabaseUrl && !supabaseUrl.includes("placeholder-project")) {
      const adminClient = createSupabaseClient(supabaseUrl, serviceKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });

      const { data: license } = await adminClient
        .from("platform_licenses")
        .select("id, license_key, status, expires_at, metadata")
        .eq("license_key", key)
        .maybeSingle();

      if (license) {
        if (license.status === "REVOKED" || license.status === "SUSPENDED") {
          return NextResponse.json(
            { valid: false, error: "This license key has been suspended or revoked." },
            { status: 403 }
          );
        }

        const boundDevice = (license.metadata as any)?.bound_device_id;
        if (boundDevice && boundDevice !== deviceId) {
          return NextResponse.json(
            {
              valid: false,
              error: "This license key is already activated on another device. Contact DIGISOLVNET Support.",
            },
            { status: 403 }
          );
        }

        // Bind to this device on first activation
        if (!boundDevice) {
          await adminClient
            .from("platform_licenses")
            .update({
              metadata: { ...(license.metadata as any), bound_device_id: deviceId, activated_at: new Date().toISOString() },
            })
            .eq("id", license.id);
        }

        return NextResponse.json({
          valid: true,
          license_key: license.license_key,
          expires_at: license.expires_at,
          ...limits,
          message: `License activated (${limits.plan_tier.toUpperCase()} plan)!`,
        });
      }
    }

    return NextResponse.json({
      valid: true,
      license_key: key,
      ...limits,
      message: `License activated (${limits.plan_tier.toUpperCase()} plan)!`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { valid: false, error: error.message || "Activation failed" },
      { status: 500 }
    );
  }
}
