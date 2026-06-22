import Lead from "../models/Lead.js";
import { sendMail } from "../services/mailer.js";
import { confirmationMail } from "../services/mailTemplates/confirmationMail.js";
import { welcomeMail } from "../services/mailTemplates/welcomeMail.js";
import { campaignMail } from "../services/mailTemplates/campaignMail.js";

async function mailRoutes(fastify, _options) {
  fastify.get("/", async (request, reply) => {
    return { hello: "world" };
  });

  fastify.post("/subscribe", async (request, reply) => {
    try {
      const { email } = request.body;
      await Lead.create({ email });
      const url = `http://localhost:3000/verify/${email}`;
      await sendMail(email, confirmationMail(url));
      reply.send({ message: "Ok!" });
    } catch (error) {
      console.error("Could not save the Lead", error.message);
    }
  });

  fastify.get("/verify/:email", async (request, reply) => {
    const { email } = request.params;
    try {
      const lead = await Lead.findOne({ where: { email } });
      if (lead) {
        lead.verified = true;
        await lead.save();
        console.log(`${email} is verified.`);
        reply.send({ message: "Verified!" });
      }
    } catch (error) {
      console.error(`Could not verify the lead:`, error.message);
    }
  });

  fastify.get(
    "/campaign/:campaignKey/user/:email/image.png",
    async (request, reply) => {
      const { email, campaignKey } = request.params;
      try {
        const lead = await Lead.findOne({ where: { email } });
        if (lead) {
          lead.lastCampaign = campaignKey;
          await lead.save();
          console.log(`${email} opened ${campaignKey}`);
        }
      } catch (e) {
        console.log("An error ocurred", e.message);
      }
      reply.send({ message: "Ok!" });
    },
  );

  fastify.get("/click/:campaignKey/user/:email", async (request, reply) => {
    const { email, campaignKey } = request.params;
    try {
      const lead = await Lead.findOne({ where: { email } });
      if (lead) {
        lead.lastClickedCampaign = campaignKey;
        await lead.save();
        console.log(`${email} clicked in ${campaignKey}`);
        reply.send({ message: "Ok!" });
      }
    } catch (e) {
      console.log("An error ocurred", e.message);
    }
  });

  fastify.get("/unsubscribe/:email", async (request, reply) => {
    const { email } = request.params;
    try {
      const lead = await Lead.findOne({ where: { email } });
      if (lead) {
        lead.unsubscribe = true;
        await lead.save();
        console.log(`Registration successfully cancelled.`);
        reply.send({ message: "Success!" });
      }
    } catch (e) {
      console.error(`Error cancelling subscription.`, e.message);
    }
  });
}
export default mailRoutes;
