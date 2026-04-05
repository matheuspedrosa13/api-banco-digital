package com.portfolio.banco.exception;

public class ContaJaExistenteException extends RuntimeException {
    public ContaJaExistenteException(String cpf) {
        super("Já existe uma conta cadastrada para o CPF: " + cpf);
    }
}
