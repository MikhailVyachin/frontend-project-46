import path from "path";
import fs from "fs";

import parser from "./parser.js";

export default (filepath1, filepath2) => {
    const firstFile = fs.readFileSync(path.resolve(filepath1), 'utf-8');
    const secondFile = fs.readFileSync(path.resolve(filepath2), 'utf-8');
 const parsedData1 = parser(firstFile);
 const parsedData2 = parser(secondFileFile)
 console.log('parsedData1', parsedData1)
 
 return firstFile === secondFile
};