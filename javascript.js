// 50 line of code 40 line is the logical and other 10 lines is the general line.
document.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        myFunction();

    }
})
function myFunction() {
    let input = Number(document.getElementById('input').value);
    let result = "";
    let loopPattern = "";
    let finalPattern = "";
    let i = 1;
    do {
        let j = 1;
        while (j <= i) {
            if (i % 2 == 0) {
                loopPattern += Number(i * j) + " ";
                j++

                console.log(loopPattern, "main even wala loop pattern hon.");
            }
            else {
                loopPattern += Number(i * j) + " ";
                j++
                console.log(loopPattern, "main odd wala loop pattern hon.");
            }
        }
        console.log(loopPattern, "This is bahir walal loop patter used for the loop as well.");
        var loopPatternarray = loopPattern.split(' ')
        var lenloopPatternarray = loopPatternarray.length;
        var lastindexoflooparrarytostop = loopPatternarray[lenloopPatternarray - 2]
        console.log(lastindexoflooparrarytostop, "this is the last index of the array looppatternarray");
        console.log(loopPatternarray, "this is the array pattern");
        finalPattern += loopPattern + "<br>"
        console.log(finalPattern, "main final pattern hon");
        if (lastindexoflooparrarytostop >= input) { break }
        loopPattern = "";

        i++;
    } while (i < input)

    let finalPatternarray = finalPattern.split("<br>")
    let lenfinalPatternarray = finalPatternarray.length - 2;
    let secondpartOutput = '';
    for (k = 1; k <= lenfinalPatternarray; k++) {
        secondpartOutput += finalPatternarray[lenfinalPatternarray - k] + "<br>";
    }
    result = finalPattern + "" + secondpartOutput
    document.getElementById('output').style.display = "flex";
    document.getElementById('output').innerHTML = result;
    result = ''
}