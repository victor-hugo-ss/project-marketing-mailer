import { scheduleJob } from "node-schedule";
import { campaignMail } from "./mailTemplates/campaignMail.js";
import { sendMail } from "./mailer.js";
import Lead from "../models/Lead.js";

export function schedule(timeOptions) {
  scheduleJob(timeOptions, async () => {
    const leads = await Lead.findAll({ where: { unsubscribe: false } });

    for (let lead of leads) {
      if (lead.verified) {
        await sendMail(
          lead.email,
          campaignMail("Special Promotion", "promo1", lead.email),
        );
      }
    }
  });
}
