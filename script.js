
// SpendWise Budget Tracker

// 1. Store application data
let budget = 0;
let expenses = [];

// 2. Function to calculate total expenses
function calculateTotalExpenses(expenseList) {
    let total = 0;

    for (let expense of expenseList) {
        total += expense;
    }

    return total;
}

// 3. Function to calculate remaining balance
function calculateBalance(totalBudget, totalExpenses) {
    return totalBudget - totalExpenses;
}

// 4. Function to collect user input
function startBudget() {
    budget = Number(prompt("Enter your total budget in KES:"));

    if (isNaN(budget) || budget <= 0) {
        console.log("Please enter a valid budget.");
        return;
    }

    expenses = [];

    let numberOfExpenses = Number(
        prompt("How many expenses do you want to enter?")
    );

    if (!Number.isInteger(numberOfExpenses) || numberOfExpenses < 0) {
        console.log("Please enter a valid number of expenses.");
        return;
    }

    for (let i = 0; i < numberOfExpenses; i++) {
        let expense = Number(
            prompt("Enter expense " + (i + 1) + " in KES:")
        );

        if (isNaN(expense) || expense < 0) {
            console.log("Invalid expense. Please try again.");
            i--;
        } else {
            expenses.push(expense);
        }
    }

    // 5. Perform budget calculations
    let totalExpenses = calculateTotalExpenses(expenses);
    let remainingBalance = calculateBalance(budget, totalExpenses);

    // 6. Display results in browser console
    console.log("===== SpendWise Budget Report =====");
    console.log("Total Budget: KES " + budget);
    console.log("Total Expenses: KES " + totalExpenses);
    console.log("Remaining Balance: KES " + remainingBalance);

    // Display results on webpage
    document.getElementById("budget").textContent =
        "KES " + budget;

    document.getElementById("expenses").textContent =
        "KES " + totalExpenses;

    document.getElementById("balance").textContent =
        "KES " + remainingBalance;
}
