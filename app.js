const {exec} = require('child_process');

function run(input) {
  exec(`echo ${input}`, (err, out) => {
    console.log(out);
  });
}

run(process.argv[2] || 'hello');
