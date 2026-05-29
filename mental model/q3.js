/*const nestedArray = [1, [2, 3], 4, [2, [5, 1]], 3];
const result = flattenAndUnique(nestedArray);
console.log(result); // Output: [1, 2, 3, 4, 5]*/
function flattenAndunique(nestedArray){
    const uniqueset = new set();
    function flatten(array){
        for(const element of array){
            if(array.isArray(element)){
                flatten(element);
            }else{        uniqueset.add(element);}
            
            }
        }
    }
    flatten(nestedArray);
    return Array.from(uniqueset);
        }

     
const nestedArray = [1, [2, 3], 4, [2, [5, 1]], 3];
const result = flattenAndUnique(nestedArray);
console.log(result); 