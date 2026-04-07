import { merge } from "./merge";

const collection1 = [1, 4, 7, 10];
const collection2 = [9, 6, 3, 0];
const collection3 = [2, 5, 8, 11];

const merged = merge(collection1, collection2, collection3);
console.log("Merged ascending:", merged);
