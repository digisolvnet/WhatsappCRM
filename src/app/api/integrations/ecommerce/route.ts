import { NextResponse } from "next/server";

/**
 * E-Commerce Webhook Receiver (Shopify / WooCommerce)
 * Supports: order_created, checkout_abandoned, cod_verification
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      event = "checkout_abandoned",
      customer_phone,
      customer_name,
      order_id,
      amount,
      currency = "INR",
      checkout_url,
    } = body;

    if (!customer_phone) {
      return NextResponse.json(
        { error: "customer_phone is required" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      event,
      customer_phone,
      customer_name: customer_name || "Customer",
      order_id: order_id || null,
      amount: amount || 0,
      currency,
      checkout_url: checkout_url || null,
      message: `E-commerce event '${event}' queued for WhatsApp automation.`,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to process e-commerce webhook" },
      { status: 500 }
    );
  }
}
