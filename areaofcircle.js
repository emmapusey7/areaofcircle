let a = [1,2,3,4,5];
let sum = 0;

for (let i = 0; i < a.length; i++) {
    sum += a[i];
}
console.log(sum);

function areaOfCircle(radius) {
    if (typeof radius !== 'number' || isNaN(radius)) {
        throw new TypeError('radius must be a number');
    }
    if (radius < 0) {
        throw new RangeError('radius must be non-negative');
    }
    return Math.PI * radius * radius;
}


console.log(areaOfCircle(3)); // prints area for radius 3
