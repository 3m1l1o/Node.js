
const { getAge, getUUID }= require( '../plugins');


const buildMakePerson = ({ name, birthdate}) =>{
    return {
        id: getUUID(),
        name: name,
        birthdate: birthdate,
        age: getAge( birthdate ),

    }
}

//const obj = { name: 'john', birthdate: '1980-5-6'};

//const john = buildPerson( obj );

//console.log(john);

module.exports = {
    buildMakePerson,
}