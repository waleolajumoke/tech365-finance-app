const balanceElement = document.getElementById("balance")
const incomeElement = document.getElementById("income")
const expenseElement = document.getElementById("expense")
const transactionList = document.getElementById('transaction-list')
const descriptionInput = document.getElementById("description")
const amountInput = document.getElementById("amount")
const addTransactionButton = document.getElementById("add-transaction")
const info = document.getElementById("info")
// console.log(addTransactionButton);

// fetch data from local storage 
const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

updateUI()

// get data on submit
addTransactionButton.addEventListener('click',(e)=>{
    e.preventDefault()

    // collect the data 
    const desc =   descriptionInput.value.trim()
    const amount = parseFloat(amountInput.value)
    const type = document.querySelector('input[name="transaction-type"]:checked').value
    // console.log(desc,amount, type);

    // input validation 
    if(!desc || isNaN(amount) || amount < 0){
       info.innerHTML = "Enter a valid description and amount"
       return;
    }
    transactions.push({desc,amount,type})

    // store in local storage 
    localStorage.setItem("transactions",JSON.stringify(transactions));
    // console.log(transactions);
    updateUI()
    descriptionInput.value = ""
    amountInput.value = ""

})

function updateUI(){
    // display the amounts on the page 
   const income =  transactions.filter((record)=> record.type == "income").reduce((prev,next)=> prev + parseFloat(next.amount),0)
    const expense =  transactions.filter((record)=> record.type == "expense").reduce((prev,next)=> prev + parseFloat(next.amount),0)

    const balance = income - expense

   incomeElement.textContent = `₦${income.toLocaleString()}`
   expenseElement.textContent = `₦${expense.toLocaleString()}`
   balanceElement.textContent = `₦${balance.toLocaleString()}`

//    display list of transactions 
   transactionList.innerHTML = ""
   transactions.forEach((item, index)=>{
    const element = document.createElement("li")
    element.classList.add(item.type)
    element.innerHTML = `
    <span>${item.desc}</span>
    <span>₦${item.amount.toLocaleString()}</span>
    <div > 
        <i class="ri-delete-bin-fill" onClick="deleteTransaction(${index})" style="padding-right:15px"></i>

        <i class="ri-edit-2-line" onClick="editTransaction(${index})"></i>
    </div>
    `
    transactionList.appendChild(element)
   })
}

deleteTransaction =  function(index){
    if(window.confirm("Are you sure you want to delete") ){
        transactions.splice(index,1)
        localStorage.setItem("transactions",JSON.stringify(transactions));
        updateUI()
    }
}

editTransaction = function(index){
   const item = transactions[index]
   descriptionInput.value =  item.desc
   amountInput.value = item.amount
   document.querySelector(`input[value=${item.type}]`).checked = true
   transactions.splice(index,1)
   localStorage.setItem("transactions",JSON.stringify(transactions));
   updateUI()
}