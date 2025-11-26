import { User } from "./interface";

/** @Omit */
/** When want to use most of the object properties we can use Omit to remove with union of inserted object
 * this opposite of Pick 
 * e.g
 * -    in here we use all properties except id, the id we removed
*/
function createUser(user: Omit<User, 'id'>) {
    console.log(user)
}

createUser({
    name: "hayat", address: {
        city: "new delhi", country: 'india', postcode: 1234
    }, age: 32
})