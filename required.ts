/** @Required lets the type some properties are optional to make all the properties required, we use required in typescript 
 * e.g. 
 * to create a user as of now the address is optional to make the address required here instead of changing the type we update here
*/

import { User } from "./interface";

function createUser(user: Required<User>) {
    console.log(user)
}

const user: Required<User> = {
    id: '1',
    name: '',
    age: 12,
    address: {
        city: 'New Delhi',
        country: 'India',
        postcode: 123456
    }
}
createUser(user);