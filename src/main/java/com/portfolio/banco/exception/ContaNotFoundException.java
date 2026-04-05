package com.portfolio.banco.exception;

public class ContaNotFoundException extends RuntimeException {
    public ContaNotFoundException(String numeroConta) {
        super("Conta não encontrada: " + numeroConta);
    }
}
