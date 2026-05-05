import Appointment from "../models/Appointment";
import mongoose from "mongoose";

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const getAppointments = async (req,res) =>{
    try{
        const { status } = req.query;
        const filter = status ? { status } : {};

        
    }