import { htmlTemplate } from "./htmlTemplate.js";

export function welcomeMail() {
  const content = ` <h1>Welcome to Inn Box!</h1>`;
  return htmlTemplate(content);
}
