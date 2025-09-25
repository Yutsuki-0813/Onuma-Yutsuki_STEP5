function showText(){
    var inputElement = document.getElementById('inputText');
    var outputElement = document.getElementById('output');
    var value = inputElement.value.trim();

    if(value === ""){
        alert("入力値が空です。");
        return
    }

    outputElement.textContent = "入力された値： " + value;
}