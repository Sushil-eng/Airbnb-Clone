const { check, validationResult } = require("express-validator");
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const user = require("../models/user");

exports.getLogin = (req, res, next) => {
  res.render("auth/login", {
    pageTitle: "login to airbnb",
    CurrentPage: "login",
    editing: false,
    isLoggedIn: false,
    errors: [],
    oldInput: {email: ""},
    user: {}
  });
};

exports.getsignup = (req, res, next) => {
  res.render("auth/signup", {
    pageTitle: "Signup",
    CurrentPage: "signup",
    isLoggedIn: false,
    errors: [],
    oldInput: {
      firstName: "",
      lastName: "",
      email: "",
      userType: "",
    },
    user: {}
  });
};

exports.postsignup = [
  check("firstName")
    .trim()
    .isLength({ min: 2 })
    .withMessage("First name should be 2 characters log")
    .matches(/^[A-Za-z\5]+$/)
    .withMessage("First name should contain only alphabets"),

  check("lastName")
    .matches(/^[A-Za-z\5]*$/)
    .withMessage("First name should contain only alphabets"),

  check("email")
    .isEmail()
    .withMessage("Please enter a valid Email address")
    .normalizeEmail(),

  check("password")
    .isLength({ min: 8 })
    .withMessage("Password should be atleast 8 characters long")
    .matches(/[A-Z]/)
    .withMessage("Password should contain atleast one uppercase letter")
    .matches(/[a-z]/)
    .withMessage("Password should contain atleast one lowercase letter")
    .matches(/[0-9]/)
    .withMessage("Password should contain atleast one number")
    .matches(/[!@&]/)
    .withMessage("Password should contain atleast one special character")
    .trim(),

  check("conformPassword")
    .trim()
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error("Password do not match");
      }
      return true;
    }),

  check("userType")
    .notEmpty()
    .withMessage("Please select a user Type")
    .isIn(["guest", "host"])
    .withMessage("Invalid user type"),

  check("terms")
    .notEmpty()
    .withMessage("Please accept terms and condition")
    .custom((value, { req }) => {
      if (value !== "on") {
        throw new Error("Please accept terms and condition");
      }
      return true;
    }),

  (req, res, next) => {
    const { firstName, lastName, email, password, userType } = req.body;
    let errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(420).render("auth/signup", {
        pageTitle: "Signup",
        CurrentPage: "signup",
        isLoggedIn: false,
        errors: errors.array().map((err) => err.msg),
        oldInput: {
          firstName,
          lastName,
          email,
          password,
          userType,
        },
        user: {},
      });
    }

    bcrypt
      .hash(password, 12)
      .then((hashedPassword) => {
        const user = new User({
          firstName,
          lastName,
          email,
          password: hashedPassword,
          userType,
        });
        return user.save();
      })
      .then(() => {
        res.redirect("/login");
      })
      .catch((err) => {
        return res.status(422).render("auth/signup", {
          pageTitle: "Signup",
          CurrentPage: "signup",
          isLoggedIn: false,
          errors: [err.message],
          oldInput: {
            firstName,
            lastName,
            email,
            userType,
          },
          user: {}
        });
      });
  },
];

exports.postLogin = async (req, res, next) => {
  console.log(req.body);
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  console.log("login here", user)
  if (!user) {
    return res.status(420).render("auth/login", {
      pageTitle: "Login",
      CurrentPage: "login",
      isLoggedIn: false,
      errors: ["User does not Exit"],
      oldInput: { email },
      user: {}
    });
  }

  

  const isMatch =  await bcrypt.compare(password, user.password);;
  console.log("hii is your password", password, user.password);// here is youer error
  if (!isMatch) {
    return res.status(420).render("auth/login", {
      pageTitle: "Login",
      CurrentPage: "login",
      isLoggedIn: false,
      errors: ["Password is Invalid"],
      oldInput: { email },
      user: {}
    });
  }

  req.session.isLoggedIn = true, 
  req.session.user = user, 
  await req.session.save()
  res.redirect("/");
};

exports.postlogout = (req, res, next) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
};
