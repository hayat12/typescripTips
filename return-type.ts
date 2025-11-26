/** How to get the type parameters of a functions */
function getUserDetails(id:string){
    return {
        id,
        name: "Hayatullah Rahnamoon",
        age: 32,
        address: {
            city: "Berlin",
            country: "Germany",
            postcode: 123456
        }
    }
}

type TViewUserDetails = ReturnType<typeof getUserDetails>;
const details:TViewUserDetails = {
    name: "Hayatullah",
    id: "1",
    age: 32,
    address: {
        city: "New Yark",
        country: "US",
        postcode: 12344
    }
}
console.log(details);
