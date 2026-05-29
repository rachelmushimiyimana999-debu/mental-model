/*const items = [
  { type: 'fruit' },
  { type: 'vegetable' },
  { type: 'fruit' },
  { type: 'fruit' },
  { type: 'vegetable' },
  { type: 'grain' },
];

const counts = groupByAndCount(items);
console.log(counts); tput: { fruit: 3, vegetable: 2, grain: 1 }*/

function groupbyAndCount(items) {
    const counts = {};
for(const item of  items){
    const type = item.type;
    if(counts[type]){
    }counts[type]++;

    }
    return counts;
} 

const items = [
  { type: 'fruit' },
  { type: 'vegetable' },
  { type: 'fruit' },
  { type: 'fruit' },
  { type: 'vegetable' },
  { type: 'grain' },
];

