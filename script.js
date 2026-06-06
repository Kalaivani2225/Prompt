const form = document.getElementById("transactionForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const transactionList = document.getElementById("transactionList");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item => {

        if(item.type === "income"){
            totalIncome += item.amount;
        }
        else{
            totalExpense += item.amount;
        }
    });

    balance.textContent =
        `₹${totalIncome - totalExpense}`;

    income.textContent =
        `₹${totalIncome}`;

    expense.textContent =
        `₹${totalExpense}`;
}

function displayTransactions(){

    transactionList.innerHTML = "";

    transactions.forEach((item,index)=>{

        const li = document.createElement("li");

        li.classList.add("transaction");

        li.innerHTML = `
            <span>
            ${item.description}
            (${item.type})
            - ₹${item.amount}
            </span>

            <button
            class="delete-btn"
            onclick="deleteTransaction(${index})">
            Delete
            </button>
        `;

        transactionList.appendChild(li);
    });

    updateSummary();
}

function deleteTransaction(index){

    transactions.splice(index,1);

    saveData();

    displayTransactions();
}

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    if(
        description.value.trim()==="" ||
        amount.value==="" ||
        type.value===""
    ){
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        description: description.value,
        amount: Number(amount.value),
        type: type.value
    };

    transactions.push(transaction);

    saveData();

    displayTransactions();

    form.reset();
});

displayTransactions();