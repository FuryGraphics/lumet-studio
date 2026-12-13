import { useEffect } from "react";

/**
 * Stripe Buy Button for the plan. Stripe draws the box (name, price,
 * Subscribe) inside its own iframe, so its look is set in the Stripe
 * dashboard, not here. The publishable key is public by design.
 */
const SCRIPT_SRC = "https://js.stripe.com/v3/buy-button.js";
const BUY_BUTTON_ID = "buy_btn_1Um8KJEuGerEFCnTKYpyTrqT";
const PUBLISHABLE_KEY =
  "pk_live_51UkhbTEuGerEFCnTnVDchNiVVFpDkuZvCFMrEBUEHLxVtMAfeP9I7aOTMwcUbWioQ1hTv4PXoXrG1ys2baEVYjtn00t7W39YBQ";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "stripe-buy-button": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        "buy-button-id": string;
        "publishable-key": string;
      };
    }
  }
}

/** Load Stripe's script once, only on pages that show the button. */
function useBuyButtonScript() {
  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);
}

export default function StripeBuyButton({ className }: { className?: string }) {
  useBuyButtonScript();

  return (
    <div className={className}>
      <stripe-buy-button
        buy-button-id={BUY_BUTTON_ID}
        publishable-key={PUBLISHABLE_KEY}
      />
    </div>
  );
}
