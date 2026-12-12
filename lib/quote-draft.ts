// A one-navigation handoff, never persisted or included in a URL.
let pending = '';
export function offerQuoteDraft(text:string){pending=text}
export function takeQuoteDraft(){const text=pending;pending='';return text}
