function calculateChange() {
  const billAmount = Number(document.getElementById("bill-amount").value);
  const paidAmount = Number(document.getElementById("paid-amount").value);
  const message = document.getElementById("message");
  const notesOutput = document.getElementById("notes-output");
  const changeTable = document.getElementById("change-table");
  message.textContent = "";
  notesOutput.innerHTML = "";
  changeTable.style.display = "none";
  if (billAmount <= 0 || paidAmount <= 0) {
    message.textContent = "Bill and Paid Amount should be positive numbers.";
    return;
  }
  if (paidAmount < billAmount) {
    message.textContent = "Paid Amount should be greater than or equal to Bill Amount.";
    return;
  }
  let changeToReturn = paidAmount - billAmount;
  if (changeToReturn === 0) {
    message.style.color = "green";
    message.textContent = "Exact amount paid. No change to return.";
    return;
  }
  const denominations = [2000, 500, 200, 100, 50, 20, 10, 5, 1];
  const noteCount = {};
  for (let note of denominations) {
    if (changeToReturn >= note) {
      noteCount[note] = Math.floor(changeToReturn / note);
      changeToReturn %= note;
    }
  }
  for (let note in noteCount) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>₹${note}</td><td>${noteCount[note]}</td>`;
    notesOutput.appendChild(tr);
  }
  changeTable.style.display = "block";
  message.style.color = "green";
  message.textContent = "Change calculated successfully.";
}