const { runPipeline } = require("./index");

console.log("starting test....");
runPipeline().then(() => {
    console.log("Test complete");
});
