const mongoose = require('mongoose');
const avisSchema = new mongoose.Schema(
    {
        note: {
            type: Number,
            required: true,
            min: 1,
            max: 10,
        },
        commentaire: {
            type: String,
            required: false,
        },
         dateCreation: {
            type: Date,
            default: Date.now,
        },
        timestamps: true
    }
);

module.exports = mongoose.model("Avis", avisSchema);