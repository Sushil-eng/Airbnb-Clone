const { ObjectId } = require('mongodb');
const { default: mongoose } = require('mongoose');


const homeSchema = mongoose.Schema({
  houseName: {
    type: String,
    required: true
  },
  price: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  rating: {
    type: String,
    required: true
  },
   photo: String,
  description: String

});

homeSchema.pre('findOneAndDelete', async function(next) {
  const homeId = this.getQuery()._id;
  await Favourites.deleteMany({houseId: homeId})
  next();
})

module.exports = mongoose.model('Home', homeSchema);

/*
this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this. photo =  photo;
    this.description = description;

     this._id = _id;

      save()
      static fetchAll()
      static findById(homeId)
      static deleteById(homeId) 

*/


