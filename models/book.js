const mongoose =  require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
          },

    isbn: {
        type: String,
        unique: true
        },

    authors: [{types: mongoose.Schema.Types.objectId, ref: 'author'}],

    status: {
        type: String,
        enum: ['IN', 'OUT'],
        default: 'IN'

    },

    description: {
        type: Date,
        required: true
    },

    borrowedby: {type: mongoose.Schema.Types.ObjectId, ref: 'student'},

    issuedby: {type: mongoose.Schema.Types.ObjectId, ref: 'attendant'},

    returnDate: {
        type: Date,
        default: null
    }
    
    
},{timestamps: true});