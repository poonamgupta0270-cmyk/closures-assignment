// ==========================
// QUESTION 1: CLOSURE COUNTER
// ==========================

function createCounter() {
  let count = 0; // private variable (not accessible outside)

  return {
    increment: function () {
      count++;
      console.log("Current count:", count);
    },
    decrement: function () {
      count--;
      console.log("Current count:", count);
    },
    showCount: function () {
      console.log("Current count:", count);
    }
  };
}

// Example usage:
console.log("---- Counter Example ----");
const counter1 = createCounter();
counter1.increment(); 
counter1.increment();
counter1.decrement();

console.log("Creating a second counter...");
const counter2 = createCounter(); // new closure
counter2.increment(); 
counter2.increment();
counter2.increment();
counter2.showCount();


// ============================
// QUESTION 2: BANK ACCOUNT
// ============================

function createBankAccount() {
  let balance = 0; // private variable
  let transactionHistory = []; // private transaction list

  return {
    deposit: function (amount) {
      balance += amount;
      transactionHistory.push(`Deposited: ${amount}`);
      console.log(`Deposited: ${amount}`);
    },
    withdraw: function (amount) {
      if (amount > balance) {
        console.log("Insufficient balance");
        transactionHistory.push(`Failed withdrawal: ${amount}`);
      } else {
        balance -= amount;
        transactionHistory.push(`Withdrawn: ${amount}`);
        console.log(`Withdrawn: ${amount}`);
      }
    },
    checkBalance: function () {
      console.log("Current balance:", balance);
    },
    showHistory: function () {
      console.log("Transaction History:", transactionHistory);
    }
  };
}

// Example usage:
console.log("---- Bank Account Example ----");
const account = createBankAccount();
account.deposit(500);
account.withdraw(200);
account.withdraw(400);
account.checkBalance();

// balance is private
console.log("Trying to access balance directly:", account.balance); // undefined

// show full history
account.showHistory();
