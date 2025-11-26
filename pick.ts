import { User } from "./interface";

/** @PICK */
/** When want to use some of the object properties we can use Pick with union of inserted object 
 * e.g
 * -    in here we just use age and id to update the user age
*/
function updateUser(user: Pick<User, 'age' | 'id'>) {
    console.log(user)
}

updateUser({
    id: '1',
    age: 32
})