
import Razorpay from "razorpay";

export async function POST(req) {
  try {
    const body = await req.json();
    const { amount, currency = "INR" } = body;

    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: Math.round(amount * 100),
      currency,
      receipt: "receipt_" + Date.now(),
      payment_capture: 1,
    };

    const order = await instance.orders.create(options);

    return Response.json(order);
  } catch (error) {
    console.error("Order creation failed:", error);
    return Response.json({ error: "Failed to create order" }, { status: 500 });
  }
}
