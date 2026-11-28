import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { broadcast_id, segment = "unreplied", scheduled_at } = body;

    if (!broadcast_id) {
      return NextResponse.json(
        { error: "broadcast_id is required" },
        { status: 400 }
      );
    }

    const { data: recipients, error: recError } = await supabase
      .from("broadcast_recipients")
      .select("id, phone, status, contact_id")
      .eq("broadcast_id", broadcast_id);

    if (recError) {
      return NextResponse.json({ error: recError.message }, { status: 500 });
    }

    const filtered = (recipients || []).filter((r: any) => {
      if (segment === "read") return r.status === "read";
      if (segment === "failed") return r.status === "failed";
      if (segment === "unreplied") return r.status === "sent" || r.status === "delivered" || r.status === "read";
      return true;
    });

    return NextResponse.json({
      success: true,
      broadcast_id,
      segment,
      scheduled_at: scheduled_at || null,
      matched_count: filtered.length,
      recipients: filtered,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to compute retargeting audience" },
      { status: 500 }
    );
  }
}
