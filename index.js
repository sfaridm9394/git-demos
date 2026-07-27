console.log("Hello, World!");
for (let i = 0; i < 5; i++) {
    console.log(`Iteration ${i}`);
}
console.log("Hello, Sha!");

const fs = require('fs');

const filePath = 'output.txt';

fs.writeFile(filePath, 'Hello, World!', (err) => {
    if (err) {
        console.error('Error writing to file:', err);
    } else {
        console.log('File written successfully!');
    }
});
