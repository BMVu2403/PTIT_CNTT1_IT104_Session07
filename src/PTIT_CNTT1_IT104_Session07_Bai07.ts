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

class SavingAccount extends Account {
    interestRate: number;

    constructor(accountNumber: string, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    withdraw(amount: number): void {
        if (amount > 0 && this.balance - amount >= 0) {
            this.balance -= amount;
            this.history.push(`Rút: ${amount} - Số dư: ${this.balance}`);
        }
    }
}

let acc = new SavingAccount("123456", 1000, 0.05);
acc.deposit(500);
acc.withdraw(300);
acc.withdraw(1200);
acc.withdraw(200);
acc.showHistory();
