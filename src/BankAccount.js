class BankAccount {
    constructor(owner, balance = 0) {
        if(typeof owner !== 'string'){
            throw new Error('owner deve essere una stringa')
        };
        
        if(typeof balance !== 'number' || balance <= 0) {
            throw new Error('balance deve essere un numero >= a 0')
        };
        
        this._owner = owner;
        this._balance = balance;
    }

    getBalance() {
        return this._balance;
    }

    deposit(amount) {
        if(typeof amount !== 'number' || amount < 0) {
            throw new Error('amount deve essere un numero maggiore di 0')
        };

        this._balance += amount;
        return this._balance;
    }

    withdraw(amount) {
        if(typeof amount !== 'number' || amount <= 0) {
            throw new Error('amount deve essere un numero maggiore di 0')
        };
        
        if(amount > this._balance) {
            throw new Error('Saldo insufficiente, inserire un altro importo')
        };

        this._balance -= amount;
        return this._balance;
    }

    transfer(amount, otherAccount) {
        if(typeof amount !== 'number' || amount <= 0) {
            throw new Error('amount deve essere un numero maggiore di 0')
        };
        
        if(this._balance < amount){
            throw new Error('il saldo non è sufficiente')
        };
        
        if(!(otherAccount instanceof BankAccount)){
            throw new Error('il destinatario non è valido')
        };
        
        this.withdraw(amount);
        otherAccount.deposit(amount);
    }

    };


export { BankAccount }
