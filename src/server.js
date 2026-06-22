import app from "./app.js";
import sequelize from "./config/db.js";

const port = process.env.PORT;

try {
  await sequelize.authenticate();
  console.log("Connection has been established successfully.");

  await sequelize.sync();

  app.listen({ port });
  console.log(`server running on port: ${port}`);
} catch (e) {
  console.error(e);
  process.exit(1);
}
