document.getElementById("date").value =
new Date().toISOString().slice(0,10);

function addExpense(){
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    expenses.push({
        amount: amount.value,
        date: date.value,
        note: note.value
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));
    amount.value = "";
    note.value = "";
}
