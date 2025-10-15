require("colors");
const dotenv = require("dotenv");
dotenv.config();
const { Sequelize, Model, DataTypes } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB,
  process.env.USER,
  process.env.PASSWORD,
  {
    host: "localhost",
    logging: false,
    dialect:
      "mysql" /* one of 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql' | 'db2' | 'snowflake' | 'oracle' */,
  }
);

try {
  sequelize.authenticate();

  console.log(`Connection has been established successfully.`.bgGreen);
} catch (error) {
  console.log("Unable to connect to the database:".bgRed, error);
}
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.contact = require("./contact")(sequelize, DataTypes);
db.user = require("./user")(sequelize, DataTypes, Model);

db.user.hasOne(db.contact, {
  foreignKey: "user_id",
  as: "contactDetails",
});

db.contact.belongsTo(db.user, {
  foreignKey: "user_id",
  as: "userDetails",
});

db.sequelize.sync({ force: false });
module.exports = db;
