const fs = require('fs')

const input = fs.readFileSync('./input.txt').toString().split('\n').map(i => i.replace('\r', ''))

const dubs = {}
for (const i of input) {
    dubs[i] = (dubs[i] ?? 0) + 1
}

const sorted = Object.entries(dubs).sort(([, a], [, b]) => b - a)

let total = 1
sorted.slice(0, 3).forEach(arr => {
    total *= arr[0]
})
console.log(total);


