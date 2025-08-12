export{};

class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, balance: number = 0, status: string = "active") {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }

    deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nạp: ${amount} - Số dư: ${this.balance}`);
        }
    }

    withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: ${amount} - Số dư: ${this.balance}`);
        }
    }

    showHistory(): void {
        console.log(`Lịch sử tài khoản ${this.accountNumber}:`);
        this.history.forEach(h => console.log(h));
    }
}

class CheckingAccount extends Account {
    overdraftLimit: number;

    constructor(accountNumber: string, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    withdraw(amount: number): void {
        if (amount > 0 && this.balance - amount >= -this.overdraftLimit) {
            this.balance -= amount;
            this.history.push(`Rút: ${amount} - Số dư: ${this.balance}`);
        }
    }
}

let acc = new CheckingAccount("987654", 1000, 500);
acc.deposit(300);
acc.withdraw(1100);
acc.withdraw(600);
acc.withdraw(200);
acc.showHistory();
