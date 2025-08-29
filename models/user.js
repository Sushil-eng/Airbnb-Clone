const { ObjectId } = require('mongodb');
const { default: mongoose } = require('mongoose');



const userSchema = mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'frist name is required']
  },

  lastName : {
    type: String
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true
  },

  password:{ 
    type: String,
    required: [true, 'Password is required']

  },

  userType: {
    type: String,
    enum: ['guest', 'host'],
    default: 'guest'
  },

  favourites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Home'
  }]

});

module.exports = mongoose.model('user', userSchema);




