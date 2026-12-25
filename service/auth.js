// This is basically a diary we talked in car parking example

const sessionIdToUserMap = new Map(); // hashmap


function setUser(id , user){
    sessionIdToUserMap.set(id, user);
} 

function getUser(id) {
    return sessionIdToUserMap.get(id);
}

module.exports = {
    setUser,
    getUser,
};
