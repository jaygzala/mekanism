const m = require('mongoose');
const expr = require('express');
const { isEmail } = require('validator');

m.connect('mongodb://127.0.0.1:27017/test').then(() => console.log('Connected to MongoDB'))
.catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
});


const schema = new m.Schema({
    name: {
        type: String,
        require: true
    },
    password: { type: String, required: true },
    email: {
    type: String,
    required: true,
    validate: [isEmail, 'invalid email'],
    createIndexes: { unique: true },
},
})

//const Table = m.model('user', schema);


const newuser = {
  name: 'name',
  password: 'pass',
  email: 'jay@gmail.com',
};

console.log('Created article:', newuser);
await Table.insertOne(newuser);


