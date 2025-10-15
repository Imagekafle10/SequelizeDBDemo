const { Sequelize, Op, where } = require("sequelize");
const { QueryTypes } = require("sequelize");
var db = require("../models");
var User = db.user;
let Contact = db.contact;
var addUser = async (req, res) => {
  const jane = await User.create({ firstName: "hari", lastName: "Watson" });
  //   const jane = User.build({ firstName: "Jane", lastName: "Watson" });
  console.log(jane instanceof User); // true
  console.log(jane.firstName); // "Jane"

  // jane.set({
  //   firstName: "Anuj",
  //   lastName: "Kumar",
  // });

  await jane.update({ firstName: "harik", lastName: "Rampali" });

  await jane.save();
  //   await jane.save();
  console.log("Jane was saved to the database!");

  // await jane.destroy();

  console.log(jane.toJSON());
  res.status(200).json(jane);
};

const getUsers = async (req, res) => {
  const data = await User.findAll({});
  res.status(200).json({ sucess: true, data: data });
};

const getUser = async (req, res) => {
  const data = await User.findOne({
    where: {
      id: req.params.id,
    },
  });
  if (!data) {
    res.status(400).json({ success: false, message: "No Record Found" });
  } else {
    res.status(200).json({ sucess: true, data: data });
  }
};

const postUser = async (req, res) => {
  const val = req.body;
  var data;

  if (val.length > 1) {
    data = await User.bulkCreate(val);
  } else {
    data = await User.create(val);
  }

  res.status(200).json({ sucess: true, data: data });
};

const deleteUser = async (req, res) => {
  const data = User.destroy({
    where: {
      id: req.params.id,
    },
  });
  res.status(200).json({ sucess: true, message: "Delete SucessFull" });
};

const patchUser = async (req, res) => {
  const updateData = req.body;
  const data = User.update(updateData, {
    where: {
      id: req.params.id,
    },
  });
  res.status(200).json({ sucess: true, data: "Updated Sucessfull" });
};

const queryUser = async (req, res) => {
  const user = await User.create(
    {
      firstName: "alice",
      lastName: "gupta",
    },
    { fields: ["firstName"] }
  );

  res.status(200).json({ sucess: true, data: user });
};

const getQueryUser = async (req, res) => {
  const data = await User.findAll({
    //   attributes: [
    //     // "id",
    //     // "firstName",
    //     // "lastName",
    //     [Sequelize.fn("COUNT", Sequelize.col("id")), "count"],
    //   ],

    // });
    attributes: {
      exclude: ["firstName", "lastName"],
      include: ["id"],
    },
    where: {
      [Op.and]: [{ id: 10 }, { firstName: "saiyara" }],
    },
    // attributes: [
    //   "lastName",
    //   [Sequelize.fn("COUNT", Sequelize.col("id")), "userCount"],
    // ],
    // group: "lastName",
    // order: [["userCount", "ASC"]],
    // limit: 1,
    // offset: 1,
    //   const data = async (req, res, next) => {
    // const data = await User.findAll({
    //   where: {
    //     id: {
    //       [Op.gt]: 4,
    //     },
    //   },
  });

  res.status(200).json({ sucess: true, data: data });
};

const findersUser = async (req, res, next) => {
  // const data = await User.findOne({
  //   where: {
  //     lastName: "pandey",
  //   },
  // });

  // const data = await User.findByPk(2);

  // const [data, created] = await User.findOrCreate({
  //   where: { firstName: "Monuy" },
  //   defaults: {
  //     lastName: "Khare",
  //   },
  // });

  const { count, rows } = await User.findAndCountAll({
    where: {
      lastName: "pandey",
    },
  });

  res.status(200).json({ sucess: true, data: rows, count: count });
};

const getSetVirtualUser = async (req, res, next) => {
  const data = await User.findAll({
    where: {
      lastName: "pandey",
    },
  });
  // const data = await User.create({
  //   firstName: "Suresh",
  //   lastName: "Raymajhi",
  // });
  res.status(200).json({ sucess: true, data: data });
};

const validateUser = async (req, res, next) => {
  let data = {};
  let messages = {};
  try {
    data = await User.create({
      firstName: "anapurna",
      lastName: "raymajhi",
    });
  } catch (error) {
    // console.log(error.errors);
    let message;
    error.errors.forEach((e) => {
      switch (e.validatorKey) {
        case "isAlpha":
          message = error.message;
          break;
        case "isLowercase":
          message = "Only Lowercase are allowed";
          break;
        case "len":
          message = "Min 2 Max 10 chars allowed";
          break;
      }

      messages[e.path] = message;
    });
  }
  res.status(200).json({ data: data, message: messages });
};

const rawQueriesUser = async (req, res, next) => {
  // const users = await db.sequelize.query("SELECT * FROM `users`", {
  //   type: QueryTypes.SELECT,
  //   model: User,
  //   mapToModel: true,
  //   plain: false,
  // });

  // const users = await db.sequelize.query(
  //   "SELECT * FROM users WHERE lastName = ?",
  //   {
  //     replacements: ["raymajhiNepali"],
  //     type: QueryTypes.SELECT,
  //   }
  // );

  // const users = await db.sequelize.query(
  //   "Select *from users where id In(:id)",
  //   {
  //     replacements: { id: [1, 2] },
  //     type: QueryTypes.SELECT,
  //   }
  // );

  const users = await db.sequelize.query(
    "SELECT * FROM users WHERE firstName LIKE :search_name",
    {
      replacements: { search_name: "saiyara%" },
      type: QueryTypes.SELECT,
    }
  );
  res.status(200).json({
    data: users,
  });
};

const oneToOneUser = async (req, res, next) => {
  try {
    // var data = await User.create({ firstName: "ignskkd", lastName: "tiwari" });

    // if (data && data.id) {
    //   await Contact.create({
    //     permanent_address: "xyz",
    //     current_address: "Nepal",
    //     user_id: data.id,
    //   });
    // }
    // var data = await User.findAll({
    //   attributes: ["firstName", "lastName"],
    //   include: [
    //     {
    //       model: Contact,
    //       as: "contactDetails",
    //       attributes: ["permanent_address", "current_address"],
    //     },
    //   ],
    // });

    var data = await Contact.findAll({
      attributes: [("permanent_address", "current_address")],
      include: [
        {
          model: User,
          as: "userDetails",
          attributes: ["firstName", "lastName"],
        },
      ],
    });
    res.status(200).json({ data: data });
  } catch (error) {
    console.log(error);
  }
};

const oneToManyUser = async (req, res, next) => {
  const data = await Contact.create({
    permanent_address: "xyz",
    current_address: "Nepal",
    user_id: 6,
  });

  // var data = await User.findAll({
  //   attributes: ["firstName", "lastName"],
  //   include: [
  //     {
  //       model: Contact,
  //       as: "contactDetails",
  //       attributes: ["permanent_address", "current_address"],
  //     },
  //   ],
  //   where: { id: 6 },
  // });
  res.status(200).json({
    success: true,
    data: data,
  });
};
module.exports = {
  addUser,
  getUsers,
  getUser,
  postUser,
  deleteUser,
  patchUser,
  queryUser,
  getQueryUser,
  findersUser,
  getSetVirtualUser,
  validateUser,
  rawQueriesUser,
  oneToOneUser,
  oneToManyUser,
};
