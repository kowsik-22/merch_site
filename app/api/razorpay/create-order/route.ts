import { NextRequest, NextResponse } from "next/server";
import { razorpay } from "@/lib/razorpay";
import { CustomerDetails, OrderLineItem } from "@/lib/types";
import { savePendingOrder } from "@/lib/pendingOrders";
import { products } from "@/lib/products";
import { calculateOrderTotal } from "@/lib/pricing";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // ---- customer details: never trust the browser, clean and validate ----
    const customer: CustomerDetails = {
      name: String(body.customer?.name ?? "").trim().slice(0, 100),
      email: String(body.customer?.email ?? "").trim().slice(0, 150),
      phone: String(body.customer?.phone ?? "").replace(/\D/g, ""),
    };
    if (
      !customer.name ||
      !/^\S+@\S+\.\S+$/.test(customer.email) ||
      !/^[6-9]\d{9}$/.test(customer.phone)
    ) {
      return NextResponse.json({ error: "Invalid customer details" }, { status: 400 });
    }

    // ---- cart: rebuild every line from OUR product list ----
    // The browser only tells us WHICH product, size and how many. Names and
    // prices are looked up here, so changing a price in the browser does
    // nothing.
    const requested: unknown = body.items;
    if (!Array.isArray(requested) || requested.length === 0 || requested.length > 20) {
      return NextResponse.json({ error: "Cart is empty or invalid" }, { status: 400 });
    }

    const items: OrderLineItem[] = [];
    for (const raw of requested) {
      const product = products.find((p) => p.id === raw?.productId);
      const quantity = Number(raw?.quantity);
      const size = String(raw?.size ?? "");

      if (!product) {
        return NextResponse.json({ error: "Unknown product" }, { status: 400 });
      }
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
      }
      if (!product.sizes.includes(size)) {
        return NextResponse.json({ error: "Invalid size" }, { status: 400 });
      }

      items.push({
        productId: product.id,
        name: product.name,
        size,
        quantity,
        priceInRupees: product.priceInRupees,
      });
    }

    const amountInRupees = calculateOrderTotal(items).total;

    const order = await razorpay.orders.create({
      amount: Math.round(amountInRupees * 100), // Razorpay expects paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    // Stash the customer + items now, keyed by this order's ID, so the
    // webhook can find them later even if the customer closes the tab.
    await savePendingOrder(order.id, { customer, items });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error("create-order error:", err);
    return NextResponse.json(
      { error: "Failed to create Razorpay order" },
      { status: 500 }
    );
  }
}