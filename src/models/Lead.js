import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";

const Lead = sequelize.define("Lead", {
  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  unsubscribe: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  lastCampaign: {
    type: DataTypes.STRING,
  },
  lastClickedCampaign: {
    type: DataTypes.STRING,
  },
});

export default Lead;
