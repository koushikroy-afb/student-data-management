import express from "express";
import mongoose  from "mongoose";
const studentSchema=new mongoose.Schema({
    name:{
        type:"String",
        required:true,
    },
    roll:{
        type:"String",
        required:true,
        unique:true,
    },
    phone:{
        type:"Number",
        required:true,
       
    },
    class:{
        type:"String",
        required:true,
    },
    section:{
        type:"String",
        required:true,
    }
});
 const student =mongoose.model('student',studentSchema);
 export default student;

    