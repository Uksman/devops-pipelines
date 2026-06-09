function runPipeline() {
    console.log("Starting pipeline...");

    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Waiting 3 seconds...");
            console.log("Pipeline complete");
            resolve();
        }, 3000);
    });
}

if (require.main === module) {
    runPipeline();
}

module.exports = { runPipeline };
