/** @Extract */
/** if there is a list of roles and we want a subset of roles by using 
 * @Extract with a union of roles we want e.g as follow */

type Roles = "Admin" | "Users" | "QA";
type T = Extract<Roles, "Admin" | "Users">;
const currentRole:T = "Admin";

/** Or if we have two list of roles 
 * ( @Intersection ) of those 
 * e.g.
*/
type AlternativeRoles = "Developer" | "UAT" | "Sales" | "Admin" | "Users";

type Q = Extract<Roles, AlternativeRoles>
