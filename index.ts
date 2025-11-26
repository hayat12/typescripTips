import { User } from "./interface";

/** View Full user details */
function viewUserDetails():User{
    return {
        id: "1",
        name: "Hayatullah Rahnamoon",
        age: 32,
        address: {
            city: "New Delhi",
            country: "India",
            postcode: 123456
        }
    }
}

console.log(viewUserDetails())