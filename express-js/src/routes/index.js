const router = require("express").Router();

const homeController = require("../controllers/home.controller");

router.get("/ping", homeController.pingApi);

module.exports = router;
