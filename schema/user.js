const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    name: {type:String,required:true},
    designation: String,
    age:Number,
    dob:Date,
    active:{type:Boolean,default:true},
    gender:{type:String,enum:["male","female"]}
}, {
    timestamps: true
});

module.exports = mongoose.model('user', UserSchema);