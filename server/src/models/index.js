/*const User = require("./User");

module.exports = { User };*/

/*const User = require("./User");
const Sermon = require("./Sermon");
const Event = require("./Event");

module.exports = { User, Sermon, Event };*/

const sequelize = require("../config/db");
const User = require("./User");
const Sermon = require("./Sermon");
const Event = require("./Event");

module.exports = { sequelize, User, Sermon, Event };


