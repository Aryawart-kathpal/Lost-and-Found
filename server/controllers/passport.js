const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');
const Token = require('../models/Token');
const crypto = require('crypto');
const CustomError = require('../errors');
const { log } = require('console');

passport.use(new GoogleStrategy({
    clientID : process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/api/v1/auth/google/callback"
},/* **CORRECT */ 
    async(accessToken,refreshToken,profile,done) =>{
        const existingUser = await User.findOne({googleId:profile.id});
        // I think I would have to delete this user
        if(existingUser){
            return done(null,existingUser);
        }

        const user = await User.create({
            name:profile.displayName,
            email:profile.emails[0].value,
            googleId:profile.id,
            password : 'googlepass',
        });

        done(null,user);
    }
));

passport.serializeUser((user,done)=>{
    done(null,user.id);
});

passport.deserializeUser(async (id,done)=>{
    try {
        const user = await User.findById(id);
        done(null,user);
    } catch (error) {
        done(error,null);
    }
});