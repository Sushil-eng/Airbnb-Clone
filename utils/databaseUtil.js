const { MongoClient } = require('mongodb');


const url = 'mongodb://localhost:27017/';
const client = new MongoClient(url, {
  tls: true,
  tlsAllowInvalidCertificates: false // Make sure this is false unless you're doing local testing
});

let _db;

const mongoConnect = (callback) => {
  client.connect()
    .then(() => {
      console.log('Connected to Database');
      callback();
      _db = client.db("infra");
    })
    .catch(err => {
      console.log('❌ Failed to connect to the database');
      console.error(err);
    });
};

const getDb = () => {
  if(!_db) {
    console.log('❌ No database found!');
    throw new Error('No database found!'); 
  }
  return _db;
}

exports.mongoConnect = mongoConnect;
exports.getDb = getDb;