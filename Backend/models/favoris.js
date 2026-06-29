const mongoose = require('mongoose');
const favorisSchema = new mongoose.Schema (
    {
        dateAjout: {
            type: Date,
            default: Date.now,
        },
        timestamps: true
    }
);

module.exports = mongoose.model("Favoris", favorisSchema);