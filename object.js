const person ={
    F_name :'NDONGOZI',
    L_name : "Jean Chrispin",
    age : 26,
    education_level : "Bachelor's Degree",
    address : {
        street:"tesla road",
        city:'Austin',
        state:'texas',
        country:"united States",
        zipCode:"78725"

    }
}

person.F_name = 'Muco';
person.Car_name = "Tesla";
delete person.education_level;
console.log(person.hasOwnProperty("address"));
console.log("country" in person);
for (let prop in person){
    console.log(prop +" : "+ person[prop])
}
