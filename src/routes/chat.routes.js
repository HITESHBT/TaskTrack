const express= require('express')
const router=express.Router();
const controller=require('../controller/chat.controller')
router.post("/",controller.chat);
module.exports= router