const mongoose = require('mongoose');
const agentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        phone: {
            type: String,
            required: true,
            unique: true
        },     
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            default: "user",
        },
        dateEmbauche: {
            type: Date,
            required: true
        },
        isVerified: {
            type: Boolean,
            default: false
        },
             
    }
);

module.exports = mongoose.model("Agent", agentSchema);