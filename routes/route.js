import express from "express";
import {home, student_new_record,add_new_record,edit_student_record,update_reord, delete_student,search_student} from "../controllers/home.js";
const route = express.Router();
 
route.get('/',home);
route.get('/new_record',student_new_record)
route.post('/new_record',add_new_record);
route.get('/edit/:id',edit_student_record)
route.post('/update_reord/:id',update_reord);
route.post('/delete/:id',delete_student);
route.post('/search',search_student)

export default route;

