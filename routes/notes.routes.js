const express=require("express");
const router=express.Router();
const{getallNotes,getNotesId,createNotes,updateNotes,deleteNotes}=require('../controllers/notes.controller')

router.get("/",getallNotes);
router.get("/:id",getNotesId);
router.post("/",createNotes);
router.put("/:id",updateNotes);
router.delete("/:id",deleteNotes);

module.exports=router;