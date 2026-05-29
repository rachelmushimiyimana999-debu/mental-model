/*const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

const transformed = transformToObject(users);
console.log(transformed); // Output: { '1': 'Alice', '2': 'Bob', '3': 'Charlie' }*/
function transformToobject(users){
    const result = {};
    for(const user of users){
        result[user.id] = user.name;

    }
    return result;

}
const counts = groupByAndCount(items);
console.log(counts); const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

const transformed = transformToObject(users);
console.log(transformed);

