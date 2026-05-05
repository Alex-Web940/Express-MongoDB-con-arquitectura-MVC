import mongoose from "mongoose";    
const appointmentSchema = new mongoose.Schema(
    {
        date: {
            type: Date,
            required: [true, 'La fecha es obligatoria'],
        },
        reason: {
            type: String,
            required: [true, 'El motivo de la cita es obligatorio'],
            trim: true 
        },
        status: {
            type: String,
            enum: ['pending', 'completed', 'cancelled'],
            default: 'pending',
        },
        
        pet: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'pet',
            required: [true, 'la cita debe de estar asociada a una mascota'],
        },
        notes: {
            type: String,
            trim: true,
        },
    },
    { timestamps: true }

);

export default mongoose.model('appointment', appointmentSchema)