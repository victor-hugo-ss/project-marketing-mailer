import { htmlTemplate } from "./htmlTemplate.js";

export function confirmationMail(url) {
  const content = `<a href="${url}"><h1>Confirm your email</h1></a>`;
  return htmlTemplate(content);
}
