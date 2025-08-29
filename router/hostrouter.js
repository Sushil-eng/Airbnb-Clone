
const express = require('express');
const hostRouter = express.Router();

const controllerhome = require('../controllers/hostController')

hostRouter.get("/addhome", controllerhome.getAddHome);
hostRouter.post("/addhome", controllerhome.gethomeadd);
hostRouter.get("/Home-Host", controllerhome.getHomeHost);
hostRouter.get("/edit-home/:homeId", controllerhome.getEditHome);
hostRouter.post("/edit-home", controllerhome.postEditHome);

// hostRouter.post("/delete-home/:homeId", controllerhome.getDelete);


exports.hostRouter = hostRouter;
