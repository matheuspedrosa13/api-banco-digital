package com.portfolio.banco.controller;

import com.portfolio.banco.dto.CriarContaRequest;
import com.portfolio.banco.dto.OperacaoRequest;
import com.portfolio.banco.dto.TransferenciaRequest;
import com.portfolio.banco.model.Conta;
import com.portfolio.banco.model.Transacao;
import com.portfolio.banco.service.ContaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/contas")
@Tag(name = "Contas", description = "Gerenciamento de contas bancárias")
@CrossOrigin(origins = "*")
public class ContaController {

    private final ContaService contaService;

    public ContaController(ContaService contaService) {
        this.contaService = contaService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Criar nova conta")
    public Conta criarConta(@Valid @RequestBody CriarContaRequest request) {
        return contaService.criarConta(request);
    }

    @GetMapping
    @Operation(summary = "Listar todas as contas")
    public List<Conta> listarContas() {
        return contaService.listarContas();
    }

    @GetMapping("/{numeroConta}")
    @Operation(summary = "Buscar conta por número")
    public Conta buscarConta(@PathVariable String numeroConta) {
        return contaService.buscarPorNumero(numeroConta);
    }

    @PostMapping("/{numeroConta}/depositar")
    @Operation(summary = "Realizar depósito")
    public ResponseEntity<Transacao> depositar(
        @PathVariable String numeroConta,
        @Valid @RequestBody OperacaoRequest request
    ) {
        return ResponseEntity.ok(contaService.depositar(numeroConta, request));
    }

    @PostMapping("/{numeroConta}/sacar")
    @Operation(summary = "Realizar saque")
    public ResponseEntity<Transacao> sacar(
        @PathVariable String numeroConta,
        @Valid @RequestBody OperacaoRequest request
    ) {
        return ResponseEntity.ok(contaService.sacar(numeroConta, request));
    }

    @PostMapping("/{numeroConta}/transferir")
    @Operation(summary = "Realizar transferência")
    public ResponseEntity<Transacao> transferir(
        @PathVariable String numeroConta,
        @Valid @RequestBody TransferenciaRequest request
    ) {
        return ResponseEntity.ok(contaService.transferir(numeroConta, request));
    }

    @GetMapping("/{numeroConta}/extrato")
    @Operation(summary = "Consultar extrato")
    public ResponseEntity<List<Transacao>> extrato(@PathVariable String numeroConta) {
        return ResponseEntity.ok(contaService.extrato(numeroConta));
    }
}
