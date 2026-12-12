// The words the site's own code writes, in every language the site serves.
//
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// How a page uses it: the page (a server component) knows its language
// (the resolved locale's code, or siteConfig.language) and passes
// `uiStringsFor(language)` to its "use client" tool as a prop; the tool
// renders `t.someKey`. This module imports nothing, so a client component
// that does import it ships only these strings, never lib/site-config.json.
// A new language is then a data change: add its entry below and its pages
// under /{code}/, and no component changes.
//
// The site's to write and extend: the starter ships it empty.

/** Every string the site's code uses, in the primary language. */
const primary = {
  reviewPaused: "Not currently for sale",
  replyEmail: "Reply email", messageLabel: "Your message", sendMessage: "Send message", sending: "Sending message…", sentMessage: "Your message was received.", sendFailed: "Your message was not saved. Check your connection and try again.",
  skip: "Skip to content", menu: "Menu", faq: "Questions before the visit", credit: "Built with ShipSite", 
  example: "Use a sample enquiry",
  exampleCredit: "Example enquiry written by Factory Visit Desk. It does not describe a completed visit.",
  exampleAddress: "Pump assembly workshop, Building 3, Longshan Industrial Park, Beilun, Ningbo, Zhejiang",
  exampleQuestions: "Can the visitor watch a housing from our order being machined?\nDoes the packing record show which units belong to our shipment?",
  briefTitle: "Factory visit brief",
  address: "Factory address",
  questions: "Questions for the visitor",
  deadline: "Payment deadline",
  offset: "UTC offset",
  entity: "Registered name",
  uscc: "Unified social credit code",
  website: "Supplier website",
  material: "Buyer-supplied material",
  notes: "Factory address and buyer questions",
  notesHint: "Factory address first, then one question per line",
  deadlineHint: "YYYY-MM-DD HH:MM",
  source: "Evidence source (optional)",
  sourceHint: "For example, a dated production record",
  editBrief: "Edit inputs",
  options: "More options",
  pending: "To confirm",
  onsite: "See onsite",
  statement: "Ask the host",
  document: "Compare records",
  pendingRequest: "Ask the host to show the relevant process or dated record; note what you can inspect.",
  onsiteRequest: "Ask to see the relevant process in operation.",
  statementRequest: "Ask the factory representative to explain and identify their role.",
  documentRequest: "Request the relevant dated record and note its scope.",
  pendingFollow: "Agree who will check this point and what evidence to bring back.",
  onsiteFollow: "If not visible, record why and arrange a further observation.",
  statementFollow: "Record the statement separately; request independent supporting evidence.",
  documentFollow: "If unavailable, request a dated copy and record what remains open.",
  evidence: "Evidence to request",
  follow: "Follow-up",
  unverified: "Buyer-supplied and unverified",
  handoff: "Return observations, statements and outstanding evidence to the buyer before the payment deadline. This brief is not a supplier verification, booking or payment recommendation.",
  runBrief: "Generate visit brief",
  workingBrief: "Preparing the visit brief",
  addAddress: "Add the factory address",
  addQuestions: "Add a question",
  addDeadline: "Set the payment deadline",
  addOffset: "Enter a UTC offset",
  downloadBrief: "Download visit brief",
  exportError: "The download could not start. Try downloading again.",
  localHint: "Free text download. No request is sent to the factory.",
  addressHint: "Building, street, district and city",
  questionHint: "One question per line",
  quote: "Get a factory visit quote",
  preview: "Your visit brief",
  issueAddress: "Enter the address of the site you want visited.",
  issueQuestions: "Enter at least one question, one per line.",
  issueDeadline: "Enter a valid local date and time.",
  issueOffset: "Use a signed offset such as +08:00 or -04:00.",
  // toolStart: "Start",
  // toolErrorTooLarge: "This file is over {limit}. Trim it or pick a smaller one.",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code ("es", "pt"). Written
 * for that market, not translated word for word: its examples, units and
 * genres are the ones its visitors know. A key left out shows the primary
 * text, which QA reports on that locale's pages. */
const translations: Record<string, Partial<UiStrings>> = {
};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolErrorTooLarge, { limit: "50 MB" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it (1,234.5 or 1.234,5). */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

/** A price in its own currency, as this language writes it (R$ 29,90, 9,99 €). */
export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}
