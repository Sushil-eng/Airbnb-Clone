const express = require("express");
const app = express();
const storeRouter = require("./router/storeRouter");
const { hostRouter } = require("./router/hostrouter");
const path = require("path");
const rootDir = require("./utils/pathUtil");
const homecontroller = require("./controllers/Error");
const {mongoConnect} = require("./utils/databaseUtil");
const { default: mongoose, Collection } = require("mongoose");
const authRouter = require("./router/authRouter");
const session = require('express-session');
const mongoDBStore = require('connect-mongodb-session')(session);
const url = 'mongodb://localhost:27017/';
const user = require("./models/user");
const multer = require('multer');


const randomString = (length) => {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, randomString(10) + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'image/png' || file.mimetype === 'image/jpg' || file.mimetype === 'image/jpeg') {
    cb(null, true);
  } else {
    cb(null, false);
  }
}

const multerOptions = {
  storage, fileFilter
};

app.use(express.urlencoded());
app.use(multer(multerOptions).single('photo'));
app.use(express.static(path.join(rootDir, "public")));
app.use("/uploads", express.static(path.join(rootDir, 'uploads')))
app.use("/host/uploads", express.static(path.join(rootDir, 'uploads')))

app.set("view engine", "ejs");
app.set("views", "views");

const store = new mongoDBStore({
  url: url,
  Collection: 'session' 
})

app.use(session({
  secret: "Ltce collage of engineering",
  resave: false,
  saveUninitialized: true,
  store
}))

app.use((req, res, next) => {
  req.isLoggedIn = req.session.isLoggedIn;
  console.log("hii", req.isLoggedIn)
  next();
})

app.use(storeRouter);
app.use(authRouter);
app.use("/host", (req, res, next) => {
  if(req.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});

app.use("/host", hostRouter);

app.use(homecontroller.getError);


const Port = 3002;

mongoose.connect(url).then(async () => {
  await user.collection.dropIndex("Email_1").catch(err => console.warn(err));
  await user.collection.createIndex(
    { Email: 1},
    {unique: true, sparse: true}
);
console.log("indexes is updated");
  });

  app.listen(Port, () => {
    console.log(`Server running on address http://localhost:${Port}`);
  })

// mongoose.connect(url).then(() => {
//   console.log('Connected to Mongo');
//   app.listen(Port, () => {
//     console.log(`Server running on address http://localhost:${Port}`);
//   });
// }).catch(err => {
//   console.log('Error while connecting to Mongo: ', err);
// });
