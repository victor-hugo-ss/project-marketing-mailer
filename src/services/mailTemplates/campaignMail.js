import { htmlTemplate } from "./htmlTemplate.js";

export function campaignMail(campaignText, campaignKey, email) {
  const content = `
    <h1>${campaignText}</h1>

    <img 
      src="http://192.168.1.100:3000/campaign/${campaignKey}/user/${email}/image.png"
      width="1"
      height="1"
      alt=""
      style="opacity:0; width:1px; height:1px;"
    />

    <a href="http://localhost:3000/click/${campaignKey}/user/${email}" style = "text-decoration: none;">
      <h1>Saiba mais</h1>
    </a>

    <a href="http://localhost:3000/unsubscribe/${email}">
      <h1>Unsubscribe</h1>
    </a>
  `;
  return htmlTemplate(content, email);
}
