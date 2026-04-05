package com.portfolio.banco.dto;

import com.portfolio.banco.model.Conta;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public record CriarContaRequest(
    @NotBlank(message = "Titular é obrigatório")
    String titular,

    @NotBlank(message = "CPF é obrigatório")
    @Pattern(regexp = "\\d{11}", message = "CPF deve ter 11 dígitos numéricos")
    String cpf,

    @NotNull(message = "Tipo de conta é obrigatório")
    Conta.TipoConta tipo
) {}
