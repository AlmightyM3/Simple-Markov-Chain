let inputText = document.getElementById("in");
let outputText = document.getElementById("out");
let inputSize = document.getElementById("size");
let outputLength = document.getElementById("length");

document.getElementById("generate").addEventListener('click', function() {
    if (inputSize.value == "") inputSize.value = 1;
    if (outputLength.value == "") outputLength.value = 10;
    let starts = [];
    let probabilities = {};
    inputText.value.toLowerCase().split(/\r?\n/).filter(item => item !== "").forEach(line => {
        let words = line.replace(/[^a-zA-Z0-9\'\s]/g, "").split(" ").filter(item => item !== "");
        starts.push(words.slice(0, inputSize.value).join(" "));
        for (let i = inputSize.value; i < words.length; i++) {
            let before = words.slice(i-inputSize.value, i).join(" ");
            if (before in probabilities) 
                probabilities[before].push(words[i]);
            else 
                probabilities[before] = [words[i]];
        }
    });

    let genText = starts[Math.floor(Math.random()*starts.length)].split(" ");
    for (let i = 0; i < outputLength.value; i++) {
        let previous = genText.slice(genText.length-inputSize.value, genText.length).join(" ");
        if (!(previous in probabilities)) break;
        genText.push(probabilities[previous][Math.floor(Math.random()*probabilities[previous].length)]);
    }
    outputText.textContent = genText.join(" ");
});

