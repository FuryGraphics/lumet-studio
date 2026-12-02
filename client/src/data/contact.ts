import { CONTACT_EMAIL } from "@/data/site";

export { CONTACT_EMAIL };

/**
 * Contact wiring for the site forms and the on-site question chat.
 *
 * None of these ask for a phone number or for text-message consent. SMS
 * opt-in is collected only by the GoHighLevel chat widget in index.html.
 *
 * FORMSPREE_ID is the hashid from the form's endpoint in the Formspree
 * dashboard (https://formspree.io/f/<id>). Change it here and both surfaces
 * follow: the contact section passes it to useForm(), the widget posts JSON to
 * FORMSPREE_ENDPOINT.
 *
 * Verified 2026-09-20: a submission to this id returns 200 and arrives by
 * email. If that ever changes, both surfaces fall back to CONTACT_EMAIL rather
 * than losing the enquiry.
 */
export const FORMSPREE_ID = "xjyvbngq";

export const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`;

/** Questions asked by the on-site chat. No phone number and no text consent.
 *  The `name` values are the field names that arrive in the email. */
export const questions = [
  {
    name: "name",
    label: "Your name",
    placeholder: "Jane Doe",
    type: "text",
    required: true,
    ask: "Hi. What's your name?",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "jane@examplelaw.com",
    type: "email",
    required: true,
    ask: "Thanks{first}. What email should we reply to?",
  },
  {
    name: "business",
    label: "Business name",
    placeholder: "Example Law, LLC",
    type: "text",
    required: false,
    ask: "What's the firm called?",
  },
  {
    name: "message",
    label: "Practice and city",
    placeholder: "Family law firm in Columbus, Ohio.",
    type: "textarea",
    required: true,
    ask: "Last one: what is the practice, and which cities do you serve? A line is plenty.",
  },
] as const;

export type QuestionName = (typeof questions)[number]["name"];
