class BankAccount {
    constructor(balance = 0) {
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        return this.balance;
    }

    withdraw(amount) {
        if (amount > this.balance) {
            return "Insufficient Balance";
        }
        this.balance -= amount;
        return this.balance;
    }
}

const account = new BankAccount();

function deposit() {
    let amt = Number(document.getElementById("amount").value);
    let res = account.deposit(amt);
    show("Balance: " + res);
}

function withdraw() {
    let amt = Number(document.getElementById("amount").value);
    let res = account.withdraw(amt);
    show(typeof res === "string" ? res : "Balance: " + res);
}

function show(msg) {
    document.getElementById("result").innerText = msg;
}
