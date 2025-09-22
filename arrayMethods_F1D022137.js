// Data array: 10 kabupaten/kota di NTB (singkatan)
const kabupatenNTB = [
  "mataram",   
  "lobar",     
  "loteng",    
  "lotim",     
  "klu",       
  "sumbawa",   
  "ksb",       
  "dompu",     
  "bima",      
  "kobim"      
];

const hasilMap = kabupatenNTB.map(kab => kab + " NTB");
console.log("map():", hasilMap);

const hasilFilter = kabupatenNTB.filter(
  kab => kab === "mataram" || kab.startsWith("lo") || kab === "klu"
);
console.log("filter():", hasilFilter);

const hasilReduce = kabupatenNTB.reduce(
  (total, kab) => total + (kab.match(/a/g) || []).length,
  0
);
console.log("reduce(): Total huruf 'a' =", hasilReduce);

const hasilFind = kabupatenNTB.find(kab => kab.includes("o"));
console.log("find():", hasilFind);

const hasilSome = kabupatenNTB.some(kab => kab.length === 3);
console.log("some():", hasilSome);

const hasilEvery = kabupatenNTB.every(kab => kab === kab.toLowerCase());
console.log("every():", hasilEvery);
