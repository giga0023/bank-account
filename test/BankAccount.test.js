import assert from 'node:assert/strict';
import test, { beforeEach, describe } from 'node:test';
import { BankAccount } from '../src/BankAccount.js';


describe('BankAccount', () => {

// Test per verificare se con dati corretti crea account
    test('controllo se il saldo è corretto', () => {
        const account = new BankAccount('Giga', 100);
        assert.strictEqual(account.getBalance(), 100)
    })
// Test lancia errore se owner non stringa
    test('errore se owner !== da stringa', () => {
        assert.throws(() => {
            const account = new BankAccount(100, 100);
        }, /owner deve essere una stringa/);
    })
// Test lancia errore se balance negativo e/o non è un numero
    test('lancia errore se balance negativo e/o non è un numero', () => {
        assert.throws(() => {
            const account = new BankAccount('Giga', -100);
        }, /balance deve essere un numero >= a 0/);
    })


// Creiamo con describe il sotto elemento deposit per testare i suoi comportamenti
// Test lancia errore se amount (parametro di deposit) non è un numero positivo
    describe('deposit', () => {

        let account;

        beforeEach(() => {
            account = new BankAccount('Giga', 100);
        });

        test('lancia errore se amount non è un numero positivo', () => {
            assert.throws(() => {
                account.deposit(-100)
            }, /amount deve essere un numero maggiore di 0/)
        });

    // Test se viene depositata una cifra valida la aggiunge a initialBalance
        test('controlla se viene depositata una cifra valida e se aggiorna initialBalance', () => {
            const expectedResult = 200;
            const cifraDepositata = 100;

            const result = account.deposit(cifraDepositata);
            const expectedNewBalance = account.getBalance();

            assert.strictEqual(result, expectedResult);
            assert.strictEqual(account.getBalance(), expectedNewBalance);
        });

    // Creiamo con describe il sottoelemento 'withdraw' per testare i suoi comportamenti
    // Test amount in withdraw(amount) deve essere un numero positivo, lancia errore se si prova a prelevare più del saldo disponibile, ritorna il nuovo saldo dopo il withdraw
        describe('withdraw', () => {

            let account;

            beforeEach(() => {
                account =  new BankAccount('Giga', 100)
            });

            test('Ritorna nuovo saldo dopo un prelievo valido', () => {
                const expectedResult = 60;
                const cifraPrelevata = 40;

                const result = account.withdraw(cifraPrelevata);
                assert.strictEqual(result, expectedResult);
                assert.strictEqual(account.getBalance(), expectedResult);
            });

            test('lancia errore se amount non è numero e se non è maggiore di 0', () => {
                assert.throws(() => {
                    account.withdraw('ciao');
                }, /amount deve essere un numero maggiore di 0/);
            });

            test('lancia errore se saldo insufficiente', () => {
                assert.throws(() => {
                    account.withdraw(200);
                }, /Saldo insufficiente, inserire un altro importo/)
            })
        })
    });

    //Creiamo con describe il sottoelemento 'transfer' per testare i suoi comportamenti
    describe('transfer', () => {

        //Validiamo 'amount' deve essere un numero e maggiore di 0 altimenti errore
        test('lancia errore se amount non è valido', () => {
            const account = new BankAccount('Giga', 200);

            assert.throws(() => {
                account.transfer('mille')
            }, /amount deve essere un numero maggiore di 0/)
        });

        //Verifichiamo se il saldo sufficiente per effettuare il transfer
        test('balance', () => {
            const mittente = new BankAccount('Giga', 50);
            const destinatario = new BankAccount('Fabio', 200);

            assert.throws(() => {
                mittente.transfer(100, destinatario)
            }, /il saldo non è sufficiente/)
        })

        //Verifichiamo se il destinatario è un istanza di BankAccount
        test('otherAccount', () => {
            const mittente = new BankAccount('Giga', 50);
            const destinatario = 'Altra banca'

            assert.throws(() => {
                mittente.transfer(40, destinatario)
            }, /il destinatario non è valido/)
        })

        //Testiamo infine se tutto funziona correttamente
        test('esegue correttamente il transfer', () => {
            const mittente = new BankAccount('Giga', 2000);
            const destinatario = new BankAccount('Fabio', 1000);

            const expectedResultMittente = 1000;
            const expectedResultDestinatario = 2000;
            const importoInviato = 1000;

            const operazione = mittente.transfer(importoInviato, destinatario);

            assert.strictEqual(mittente.getBalance(), expectedResultMittente);
            assert.strictEqual(destinatario.getBalance(), expectedResultDestinatario);
        });
    })


    });
