const mongoose = require(`mongoose`);
const User = require("./User");
const lostAndFoundSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, "Provide your name"],
        maxlength: [50, "Name should be less than 50 words"],
    },
    description: {
        type: String,
        trim: true,
        minlength: [20, "Description should be minimum of 20 words"],
        maxlength: [300, "Description should be minimum of 300 words"],
        required: [true, "Please provide description"],
    },
    category: {
        type: String,
        enum: {
            values: ["Electronics","Clothing","Accessories","Books","Stationery","Bags and Luggage","Sports Equipment","Personal Care Items","Musical Instruments","Gadgets","Personal Documents","Office Supplies","Medication","Miscellaneous"],
            message: "{VALUE} is not supported",
        },
        required: [true, "Please provide category of the item"],
    },
    location: {
        type: String,
        enum: {
            values: ['Open Air Theatre (OAT)','NIT Main Gate Parking','Guest House',"Teacher's Flat",'NIT Market','Senate Hall','Senate Canteen','Amul Canteen',"Moxie's Canteen",'Walk In Canteen','Golden Jubilee Administrative Building','NIT Sports Ground','Examination Hall','Lecture Hall','Old Administration Block','AE Lawns','Electrical Department','Mechanical Department','Civil Department','Applied Mechanics Block','MBA/MCA Department','AB Block','Computer Engineering Department','ECE Department','L-Block',"Siemen's Building",'Student Activity Centre (SAC)','Ladies Yoga Centre','Jubilee Hall','Library','CCN','Health Centre','NIT Lake','Infinity Corridor','Bhagirathi Bhawan','Cauvery Bhawan','Kalpana Chawla Bhawan','Abhimanyu Bhawan (H-1)','Bhishma Bhawan (H-2)','Chakradahar Bhawan (H-3)','Dronachary Bhawan (H-4)','Ekalavya Bhawan (H-5)','Fanibhushan Bhawan (H-6)','Girivar Bhawan (H-7)','Harihar Bhawan (H-8)','Indivar Bhawan (H-9)','Visvesvaraya Bhawan (H-10)','Vivekananda Bhawan (H-11)'],
            message: "{VALUE} is not supported",
        },
        required: [true, "Please enter location"],
    },
    phone: {
        type: String,
        required: [true, 'Please provide a phone number'],
        validate: {
            validator: function(value) {
                return this.phone.length === 10 && !isNaN(this.phone);
            },
            message: "Please enter a valid phone number",
        },
    },
    status: {
        type: String,
        enum: {
            values: ["Lost","Found"],
            message: "{VALUE} is not supported",
        },
        required: [true, "Please provide status"],
    },
    images: {
        type: [String],
        required: [true, "Please provide some item images"],
        validate: {
            validator: function(value) {
                return this.images.length <= 5;
            },
            message: "Images should not be more than 5"
        },
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    },
},{timestamps: true});

module.exports = mongoose.model("LostAndFound", lostAndFoundSchema);