export function getContactLink({ icon, value, href }: {
  icon: string;
  value: string;
  href?: string;
}) {
  if (href?.trim()) return href.trim();

  if (icon === "phone") {
    const number = value.replace(/[\s().-]/g, "");
    if (/^\+?\d{7,15}$/.test(number)) return `tel:${number}`;
  }

  if (icon === "mail") {
    const email = value.trim();
    if (/^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(email)) return `mailto:${email}`;
  }
}
