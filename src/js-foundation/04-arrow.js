

const users = [
    {
        id: 1,
        name: 'jon doe'
    },
    {
        id: 2,
        name: 'maria doe'
    }
]

const getUserById = ( user ) =>{
   const user = users.find(  (user) => user.id === id);
   
   ( user )
    ? callback( null, user)
    : callback (`User not fount whit id ${id}`);
   }

module.exports = {
getUserById,
}