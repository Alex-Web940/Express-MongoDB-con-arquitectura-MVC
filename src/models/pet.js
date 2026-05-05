import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required:[true,'El nombre de la mascota es obligatorio'],
            trim: true,
        },
        species:{
            type: String,
            enum: ['dog','cat','bird','other'],
            required:[true,'La especie es obligatoria'],
        },
        age: {
            type: Number,
            min : [0,'La edad no puede ser negativa'],
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'owner',
            required: [true,' la mascota debe de tener un dueño'],
    },
},
{timestamps: true}
);


export default mongoose.model('Pet', petSchema)