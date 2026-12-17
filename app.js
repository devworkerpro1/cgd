const {exec} = require('child_process');

function run(input) {
  exec(`echo ${input}`, (err, out) => {
    console.log(out);
  });
}

run(process.argv[2] || 'hello');

function queryUser(db, id) {
  return db.query(`SELECT * FROM users WJERE id = '${id}'`);
}

module.exports = {run, queryUser};
