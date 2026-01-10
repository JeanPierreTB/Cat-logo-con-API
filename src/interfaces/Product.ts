import type { Review } from "./Review";

export interface Product{
    id:number,
    images:string,
    title:string,
    description:string,
    category:string,
    price:string,
    stock:number,
    reviews:Review[],
    availabilityStatus:string;
}
