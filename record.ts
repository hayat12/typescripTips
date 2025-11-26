import { User } from "./interface";

type T = Record<'Admin'| 'User', User>;

const admin:T['Admin'] = {
    id: '1',
    name: "Hayatullah Rahnamoon",
    age: 32,
    address: {
        city: "New Delhi",
        country: "India",
        postcode: 12345
    }
}
const user:T['User'] = {
    id: '2',
    name: "Sarah Agy",
    age: 32,
    address: {
        city: "South Jakarka",
        country: "Indonesia",
        postcode: 12345
    }
}

function getAdmin():T['Admin']{
    return admin
}
function getUser():T['User']{
    return user;
}