import fastify from "fastify";
import Formbody from "@fastify/formbody";
import mailRoutes from "./routes/mailRouter.js";
import { schedule } from "./services/scheduler.js";

const app = fastify();

app.register(Formbody);
app.register(mailRoutes);
schedule({ seconds: 30 });

export default app;
