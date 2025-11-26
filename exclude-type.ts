/** 
 * @Exclude is Opposite extract we can exclude a specific roles 
 * e.g.
*/

import { User } from "./interface";

type UserRoles = "Admin" | "Users" | "QA";
type TQ = Exclude<UserRoles, "QA"> // "Admin" | "Users" QA is removed
const userRole:TQ = "Users";

function viewUserDetails(){
    return {
        id: "1",
        name: "Hayat",
        age: 32,
    };
}

type T = ReturnType<typeof viewUserDetails>;
type P = Parameters<typeof viewUserDetails>;

const userInfo: T = {
    id: "22",
    name: "Some Name",
    age: 222,
};

console.log(userInfo);
