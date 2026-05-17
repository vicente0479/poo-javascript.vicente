class CuentaBancaria {
    
    constructor(saldoInicial) {
        this.saldo = saldoInicial;
    }

    depositar(monto) {
        this.saldo += monto;
    }

    retirar(monto) {
        this.saldo -= monto;
    }

   
    verSaldo() {
        return this.saldo;
    }
}


const cuenta = new CuentaBancaria(1000); 

cuenta.depositar(500); 
cuenta.retirar(200);   


console.log(cuenta.verSaldo());