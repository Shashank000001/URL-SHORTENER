// This is basically a diary we talked in car parking example

const jwt = require("jsonwebtoken");
const secret= "Piyush$123@$";

//create tokens
function setUser(user){

    return jwt.sign(
        {
        _id: user._id,
        email: user.email,      
    },
     secret
    );
} 

function getUser(token) {
    if(!token) return null;
    try{
        return jwt.verify(token, secret);
    }
    catch(error){
        return null;
    }
}

module.exports = {
    setUser,
    getUser,
};
