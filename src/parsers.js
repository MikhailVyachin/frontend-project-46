import { load } from 'js-yaml'; 

const parsers = {
  json: JSON.parse,
  yml: load,   
  yaml: load,  
};

export default (data, format) => { 
  const parse = parsers[format];
  if (!parse) {
    throw new Error(`Not working format: ${format}`);
  }
  return parse(data);
};