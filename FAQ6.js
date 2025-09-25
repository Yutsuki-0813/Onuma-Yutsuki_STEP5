const maxCount = 3; // 最大表示件数

function showText() {
    const inputElement = document.getElementById("inputText");
    const outputElement = document.getElementById("output");
    const tableBody = document.getElementById("dataTable").querySelector("tbody");

    const value = inputElement.value.trim();

    if (value === "") {
        alert("入力値が空です");
        return;
    }

    // すでに3件ある場合は一番上（古いデータ）を削除
    if (tableBody.rows.length >= maxCount) {
        tableBody.deleteRow(0);
    }

    // 新しい行を追加
    const newRow = document.createElement("tr");
    const textCell = document.createElement("td");
    textCell.textContent = value;

    newRow.appendChild(textCell);
    tableBody.appendChild(newRow);

    // 入力欄をクリア
    inputElement.value = "";
}
