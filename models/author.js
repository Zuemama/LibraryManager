const mongoose =  require('mongoose');

const authorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
          },
    bio: {
        type: String,
        required: true
        },
    birthDate: {
        type: Date,
        required: true
    }
    
},{timestamps: true});
