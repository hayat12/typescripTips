/**@ReadOnly */

import { User } from "./interface";

/** if want all or any of properties to be readonly and now allowed to edit
 * e.g. in view user details i want all properties to be readonly
 */
type T = Readonly<User>;

function viewUserDetails(): T {
  const user: T = {
    id: "1",
    name: "Hayatullah",
    age: 32,
    address: {
      city: "Kalibata",
      country: "Indonesia",
      postcode: 21234,
    },
  };
  /**
   * user.id = "12";
   * e.g if try to edit will get this typescript error
   * -   Cannot assign to 'id' because it is a read-only property.ts(2540)
   * */

  return user;
}

console.log(viewUserDetails());
