function showText() {
    const inputElement = document.getElementById("inputText");
    const outputElement = document.getElementById("output");
    const showButton = document.getElementById("showButton");
    const tableBody = document.getElementById("dataTable").querySelector("tbody");
    const value = inputElement.value.trim();

    if (value === "") {
        alert("入力値が空です");
        return;
    }

    // 新しい行を作成
    const newRow = document.createElement("tr");

    // データセル
    const dataCell = document.createElement("td");
    dataCell.textContent = value;

    // 削除ボタンセル
    const deleteCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";
    deleteButton.addEventListener("click", function() {
        newRow.remove();
        // 削除後、行数が3未満ならボタンを再表示
        if (tableBody.rows.length < 3) {
            showButton.style.display = "inline-block";
        }
    });
    deleteCell.appendChild(deleteButton);

    // 行にセルを追加
    newRow.appendChild(dataCell);
    newRow.appendChild(deleteCell);
    tableBody.appendChild(newRow);

    // 入力欄をクリア
    inputElement.value = "";

    // 行数が3件に達したらボタンを隠す
    if (tableBody.rows.length >= 3) {
        showButton.style.display = "none";
    }
}
