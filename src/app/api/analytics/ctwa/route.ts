import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Query contacts that have ctwa_ad_id or referral metadata in custom_fields
    const { data: contacts } = await supabase
      .from("contacts")
      .select("id, name, phone, custom_fields, created_at")
      .order("created_at", { ascending: false })
      .limit(200);

    const adLeads = (contacts || []).filter(
      (c: any) =>
        c.custom_fields?.ctwa_ad_id ||
        c.custom_fields?.referral_source === "ad" ||
        c.custom_fields?.ad_headline
    );

    const campaignsMap: Record<
      string,
      { ad_id: string; headline: string; leads: number; latest_lead_at: string }
    > = {};

    for (const lead of adLeads) {
      const adId = lead.custom_fields?.ctwa_ad_id || "meta_ctwa_default";
      const headline = lead.custom_fields?.ad_headline || "Click-to-WhatsApp Ad";
      if (!campaignsMap[adId]) {
        campaignsMap[adId] = {
          ad_id: adId,
          headline,
          leads: 0,
          latest_lead_at: lead.created_at,
        };
      }
      campaignsMap[adId].leads += 1;
    }

    return NextResponse.json({
      success: true,
      total_ctwa_leads: adLeads.length,
      campaigns: Object.values(campaignsMap),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to load CTWA analytics" },
      { status: 500 }
    );
  }
}
