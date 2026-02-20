import mathdb from "../database/db.js";
const all_math = async () => {
  const mathvalue = await mathdb.query("SELECT * FROM math");
  return mathvalue;
};
//Unfinished database query in typescript//
id: number;
value1: number;
value2: number;
operation: string;
answer: number;
