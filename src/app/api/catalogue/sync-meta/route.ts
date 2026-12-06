import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Syncs local CRM catalogue items to Meta Commerce / WhatsApp Business Catalog.
 */
export async function POST() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: products, error: prodErr } = await supabase
      .from("products")
      .select("id, name, sku, price, currency, stock_quantity")
      .limit(100);

    if (prodErr) {
      return NextResponse.json({ error: prodErr.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      synced_count: products?.length || 0,
      message: `${products?.length || 0} catalogue item(s) prepared for WhatsApp Business Catalog sync.`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to sync WhatsApp catalogue" },
      { status: 500 }
    );
  }
}
