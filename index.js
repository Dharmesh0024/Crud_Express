const express = require('express');
const mongoose = require('mongoose');
const Contact = require('./models/contact_model');


const app = express();

/* DB */
mongoose.connect('mongodb://127.0.0.1:27017/contact-app-crud')
.then(() => console.log("✅ Database connected successfully"))
.catch(err => console.error(err));

/* Middleware */
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public'));

/* Routes */
app.get('/', async (req, res) => {
    const contacts = await Contact.find();
    res.render('home', { contacts });
});

app.get('/add-contact', (req, res) => {
    res.render('create');
});

app.get('/show/:id', async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    res.render('show', { contact });
});

app.get('/update-contact/:id', async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    res.render('update', { contact });
});

app.post('/create-contact', async (req, res) => {
    try {
        await Contact.create(req.body);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error creating contact");
    }
});



app.post('/update-contact/:id', async (req, res) => {
    const { first_name, last_name, email, phone, address } = req.body;
    await Contact.findByIdAndUpdate(req.params.id, { first_name, last_name, email, phone, address });
    res.redirect('/');
});

app.get('/delete-contact/:id', async (req, res) => {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect('/');
});

/* Server */
app.listen(3000, () => {
    console.log('Contact App is running on port 3000');
});
