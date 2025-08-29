
const Home = require("../models/home");
const fs = require("fs");


exports.getAddHome = (req, res, next) => {
  console.log("this is secondmiddleware: ", req.url, req.method, req.body);
  res.render('host/edit-home', {editing: false, pageTitle: 'Host', CurrentPage: 'addHome', isLoggedIn: req.isLoggedIn, user: req.session.user});
};

exports.getEditHome = (req, res, next) => {
 const homeId = req.params.homeId;
 console.log("Home ID:", homeId);
 const editing = req.query.editing === 'true';
 Home.findById(homeId).then(homes => {
    if (!homes) {
      console.log("Home not found for editing.");
      return res.redirect("/Home-Host");
    }

    console.log(homeId, editing, homes);
   res.render('host/edit-home', { home: homes, pageTitle: 'Edit Home to airbnb', CurrentPage: 'editHome', homeId: homeId, editing : editing , isLoggedIn: req.isLoggedIn, user: req.session.user});
 })
};

exports.getHomeHost  = (req, res, next) => {
 Home.find().then((registeredHomes) => {
  console.log("this is secondmiddleware: ", req.url, req.method, req.body, registeredHomes);
  res.render("host/host-home-add", {registerHomes: registeredHomes, pageTitle: 'Host', CurrentPage: 'Host', isLoggedIn: req.isLoggedIn, user: req.session.user});
});
};

exports.gethomeadd = (req, res, next) => {
  const { houseName, price, location, rating, description } = req.body;
  console.log("info", houseName, price, location, rating, description);
  console.log(req.file);

  if (!req.file) {
    return res.status(422).send("No image provided");
  };
  const photo = req.file.path;

  const home = new Home({houseName, price, location, rating , photo, description});
  home.save().then(() => {
    console.log("Home is Added SuccessFully");
    res.redirect("/host/Home-Host");
  });

};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, description } = req.body;
  console.log("test", req.body)
   Home.findById(id).then((home) => {
      home.houseName = houseName;
      home.price = price;
      home.location = location;
      home.rating = rating;
      home.description = description;

      if (req.file) {
        fs.unlink(home.photo, (err) => {
          if (err) {
            console.log("Error while deleting file ", err);
          }
        });
        home.photo = req.file.path;
      }

      home.save()
        .then((result) => {
          console.log("Home updated ", result);
        })
        .catch((err) => {
          console.log("Error while updating ", err);
        });
      res.redirect("/host/Home-Host");
    })
    .catch((err) => {
      console.log("Error while finding home ", err);
    });
};

exports.getDelete = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log(homeId);
  Home.deleteById(homeId).then(() => {
    res.redirect("/host/Home-Host");
  }).catch(error => {
    console.log("Error in deleting home:", error);
    res.redirect("/host/Home-Host");
  });
}


