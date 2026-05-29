/*const nestedArray = [1, [2, 3], 4, [2, [5, 1]], 3];
const result = flattenAndUnique(nestedArray);
console.log(result); // Output: [1, 2, 3, 4, 5]*/
function flattenAndUnique(nestedArray) {
    const flattenAndUniqueed = [];
    const seen = new Set();
    function flatten(array){
        for (const element of array){
            if (Array.isArray(element)){
                flatten(element);
            } else {
                if (!seen.has(element)){
                    seen.add(element);
                    flattenAndUniqueed.push(element);
                }

            }

        }
        return flattenAndUniqueed;

    }
    return flatten(nestedArray);
}
const nestedArray = [1, [2, 3], 4, [2, [5,1]], 3];
console.log(  flattenAndUnique(nestedArray));
