export function phoneDigits(phone: string) {
  return phone.replace(/\D/g, "");
}

export function whatsappHref(digits: string, text: string) {
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function telHref(phone: string) {
  return `tel:+${phoneDigits(phone)}`;
}

export function smsHref(phone: string, body: string) {
  return `sms:+${phoneDigits(phone)}?&body=${encodeURIComponent(body)}`;
}

export function mailHref(email: string, subject: string, body?: string) {
  const query = `subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
  return `mailto:${email}?${query}`;
}

export function webHref(value: string) {
  return !value || /^(https?:|mailto:)/i.test(value) ? value : `https://${value.replace(/^\/+/, "")}`;
}
