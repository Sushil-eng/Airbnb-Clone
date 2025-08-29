const express = require('express');
const storeRouter = express.Router();
const storehome = require('../controllers/storController');


storeRouter.get("/", storehome.getIndex);
storeRouter.get("/booking", storehome.getBooking);
storeRouter.get("/home", storehome.getHome);
storeRouter.get("/favourites",storehome.getFavouriteList);
storeRouter.get('/homes/:homeid', storehome.getHomeDetails);
storeRouter.post('/favourites', storehome.getpostadd);
storeRouter.post('/favourites/delete/:homeId', storehome.postRemoveFromFavourites);

module.exports = storeRouter;