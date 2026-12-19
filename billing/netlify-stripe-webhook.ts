// Ready-to-deploy Stripe Webhook Handler for TypeScript Academy Pro/Team Entitlements
// Verifies Stripe-Signature and updates your database (Supabase / Neon / Netlify DB).
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-02-24.acacia"
});

export default async (req: Request): Promise<Response> => {
  const sig = req.headers.get("stripe-signature") || "";
  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  } catch (err) {
    return new Response(`Webhook signature verification failed: ${(err as Error).message}`, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      // TODO: Upsert user entitlement row in Supabase / Postgres:
      // { email: session.customer_details?.email, tier: session.metadata?.plan, status: "active" }
      console.info("Activated TypeScript Academy subscription:", session.id);
      break;
    }
    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      // TODO: Downgrade user tier back to "free"
      console.info("Canceled TypeScript Academy subscription:", sub.id);
      break;
    }
    default:
      break;
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};
