const btnFind = document.getElementById("btn-find");
const resultBox = document.getElementById("result");
const rows = document.querySelectorAll("#temp-table tbody tr");

btnFind.addEventListener("click", () => {
    let maxTemp = -Infinity;
    let hottestDate = "";
    let hottestRow = null;

    rows.forEach((row) => {
        row.classList.remove("hottest-row");
        const cells = row.querySelectorAll("td");
        const dateText = cells[0].textContent.trim();
        const tempValue = parseFloat(cells[1].textContent.replace(",", "."));

        if (!Number.isNaN(tempValue) && tempValue > maxTemp) {
            maxTemp = tempValue;
            hottestDate = dateText;
            hottestRow = row;
        }
    });

    if (hottestRow) {
        hottestRow.classList.add("hottest-row");
        resultBox.classList.add("found");
        resultBox.textContent = `Найбільш спекотний день: ${hottestDate}, температура: +${maxTemp} °C`;
    }
});
