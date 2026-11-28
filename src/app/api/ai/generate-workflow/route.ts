import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Generates an Automation or Flow template from a natural-language use case.
 * Works out-of-the-box with smart intent parsing and can be upgraded with OpenAI/Anthropic.
 */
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
    const { prompt, target = "automation" } = body;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        { error: "Please describe your use case or flow." },
        { status: 400 }
      );
    }

    const lower = prompt.toLowerCase();

    // Smart intent detection for trigger & steps
    const isOrder = lower.includes("order") || lower.includes("cart") || lower.includes("shop") || lower.includes("payment");
    const isPricing = lower.includes("price") || lower.includes("pricing") || lower.includes("plan") || lower.includes("cost");
    const isSupport = lower.includes("support") || lower.includes("help") || lower.includes("issue") || lower.includes("ticket");

    const trigger_type = lower.includes("first") || lower.includes("new lead") || lower.includes("greet")
      ? "first_inbound_message"
      : isPricing || isOrder || isSupport
      ? "keyword_received"
      : "new_message_received";

    const replyMessage = isOrder
      ? "Thank you for your order! We are processing it and will share your tracking details shortly."
      : isPricing
      ? "Thanks for asking about our pricing! Our Starter plan starts at ₹999/mo and Pro at ₹2,499/mo. Would you like to book a quick demo?"
      : isSupport
      ? "Hi! Our support team has received your request. An agent will assist you shortly."
      : `Thanks for reaching out! Here is how we can help you with: ${prompt.slice(0, 80)}`;

    const tagName = isOrder ? "Order Inquiry" : isPricing ? "Hot Lead" : isSupport ? "Support" : "AI Generated";

    if (target === "flow") {
      return NextResponse.json({
        success: true,
        target: "flow",
        template: {
          name: `AI Flow: ${prompt.slice(0, 42)}${prompt.length > 42 ? "..." : ""}`,
          description: `Generated from prompt: "${prompt}"`,
          nodes: [
            { id: "n1", type: "trigger", label: trigger_type === "first_inbound_message" ? "First Inbound Message" : "Keyword / Message Trigger" },
            { id: "n2", type: "send_message", label: "Send WhatsApp Reply", message: replyMessage },
            { id: "n3", type: "add_tag", label: `Add Tag: ${tagName}`, tag: tagName },
          ],
          edges: [
            { from: "n1", to: "n2" },
            { from: "n2", to: "n3" },
          ],
        },
      });
    }

    return NextResponse.json({
      success: true,
      target: "automation",
      template: {
        name: `AI: ${prompt.slice(0, 45)}${prompt.length > 45 ? "..." : ""}`,
        description: `Auto-generated for use case: "${prompt}"`,
        trigger_type,
        trigger_config: trigger_type === "keyword_received" ? { keywords: isPricing ? ["price", "pricing", "plan"] : isOrder ? ["order", "cart"] : ["help", "support"] } : {},
        steps: [
          {
            id: "step_1",
            type: "send_message",
            config: { message: replyMessage },
          },
          {
            id: "step_2",
            type: "add_tag",
            config: { tag_name: tagName },
          },
        ],
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to generate workflow" },
      { status: 500 }
    );
  }
}
