const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("aksum/akudata.js", "utf8");

const sandbox = {};

vm.runInNewContext(source + "\nglobalThis.__campusData = campusData;", sandbox);

fs.writeFileSync(
  "aksum/aksum-campus.json",
  JSON.stringify(sandbox.__campusData, null, 2) + "\n",
);

console.log("Campus data converted successfully!");
console.log("Output: aksum/aksum-campus.json");
console.log("Buildings and locations:", sandbox.__campusData.buildings.length);
