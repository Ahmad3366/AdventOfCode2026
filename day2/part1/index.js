const fs = require('fs');

const input = fs.readFileSync('./input.txt').toString().split('')

const road = ['r', 'o', 'y', 'g', 'b', 'v']
let counter = 1
let total = 0

for (const i of input) {
    for (let j = 0; j <= input.length; j++) {
        if (counter >= road.length) {
            counter = 0
        }

        if (i == road[counter]) {
            total++
            counter++
            
            break
        }
        total++
        counter++
    }
    console.log('######################');
}

console.log('total: ' + total);