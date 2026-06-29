const mongoose = require('mongoose');
const toolSchema = new mongoose.Schema (
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        dateAjout: {
            type: Date,
            default: Date.now,
        },
        prix: {
            type: Number,
            default: 0  
        },
        logo: {
            type: String,
            default: ""
        },
        isVerified: {
            type: Boolean,
            default: false
        },
        timestamps: true
    }
);
  

module.exports = mongoose.model("Tool", toolSchema);