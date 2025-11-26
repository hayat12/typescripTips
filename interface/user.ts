export interface User {
    id          : string;
    name        : string;
    age         : number;
    address?    : {
        city        : string;
        country     : string;
        postcode    : number;
    }
}