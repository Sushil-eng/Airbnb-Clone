const User = require("../models/user")
const home = require("../models/home");
const Home = require("../models/home");





exports.getHomeDetails = (req, res, next) => {
  const homeID = req.params.homeid;
  console.log("Add home details Page : ",homeID);
   Home.findById(homeID).then(home => {
     if (!home) {
      console.log("Home is Not Found", home);
       res.redirect('/index')
    }else {

    res.render('store/home-Details', { home:home ,pageTitle: 'THIS IS A HOME-DETAILS', CurrentPage: 'DETAILS', isLoggedIn: req.isLoggedIn, user: req.session.user});
    }
   })
  
};

exports.getHome = (req, res, next) => {
  Home.find().then((registeredHomes) => {
    res.render('store/homelist', {registerHome: registeredHomes, pageTitle: 'THIS IS A HOME', CurrentPage: 'HOME', isLoggedIn: req.isLoggedIn, user: req.session.user});
  });
};

exports.getIndex = (req, res, next) => {
  console.log("session Value", req.session)
  Home.find().then((registeredHomes) => {
    console.log("photo", registeredHomes)
    res.render('store/index', {registerHome: registeredHomes, pageTitle: 'THIS IS A INDEX', CurrentPage: 'index', isLoggedIn: req.isLoggedIn, user: req.session.user});
  });
};

exports.getBooking = (req, res, next) => {
  Home.find().then(rows => {
    res.render('store/booking', {registerHome: rows, pageTitle: 'MY BOOKING', CurrentPage: 'booking', isLoggedIn: req.isLoggedIn, user: req.session.user});
  });
}

exports.getFavouriteList = async (req, res, next) => {
const userId = req.session.user._id;
const user = await User.findById(userId).populate('favourites');
res.render('store/favourite', {favouriteHomes: user.favourites, pageTitle: 'MY Favourites', CurrentPage: 'Favourites', isLoggedIn: req.isLoggedIn, user: req.session.user});
  };

exports.postRemoveFromFavourites = async(req, res, next) => {
   const homeId = req.params.homeId;
  favourites.findOneAndDelete({houseId: homeId})
    .then((result) => {
      console.log("Fav Removed: ", result);
    })
    .catch((err) => {
      console.log("Error while removing favourite: ", err);
    })
    .finally(() => {
      res.redirect("/favourites");
    });
};

exports.getpostadd = async (req, res, next) => {
 const homeId = req.body.id;
  const userId = req.session.user._id;
  const user = await User.findById(userId); // error is Here 

  if (!user.favourites.includes(homeId)){
    user.favourites.push(homeId);
    await user.save();
  }
  res.redirect("/favourites")
  
 }