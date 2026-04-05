package com.portfolio.banco.service;

import com.portfolio.banco.dto.CriarContaRequest;
import com.portfolio.banco.dto.OperacaoRequest;
import com.portfolio.banco.dto.TransferenciaRequest;
import com.portfolio.banco.exception.ContaJaExistenteException;
import com.portfolio.banco.exception.ContaNotFoundException;
import com.portfolio.banco.exception.SaldoInsuficienteException;
import com.portfolio.banco.model.Conta;
import com.portfolio.banco.model.Transacao;
import com.portfolio.banco.repository.ContaRepository;
import com.portfolio.banco.repository.TransacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;

@Service
public class ContaService {

    private final ContaRepository contaRepository;
    private final TransacaoRepository transacaoRepository;

    public ContaService(ContaRepository contaRepository, TransacaoRepository transacaoRepository) {
        this.contaRepository = contaRepository;
        this.transacaoRepository = transacaoRepository;
    }

    @Transactional
    public Conta criarConta(CriarContaRequest request) {
        if (contaRepository.existsByCpf(request.cpf())) {
            throw new ContaJaExistenteException(request.cpf());
        }
        var conta = new Conta();
        conta.setTitular(request.titular());
        conta.setCpf(request.cpf());
        conta.setTipo(request.tipo());
        conta.setNumeroConta(gerarNumeroConta());
        return contaRepository.save(conta);
    }

    public List<Conta> listarContas() {
        return contaRepository.findAll();
    }

    public Conta buscarPorNumero(String numero) {
        return contaRepository.findByNumeroConta(numero)
            .orElseThrow(() -> new ContaNotFoundException(numero));
    }

    @Transactional
    public Transacao depositar(String numeroConta, OperacaoRequest request) {
        var conta = buscarPorNumero(numeroConta);
        conta.setSaldo(conta.getSaldo().add(request.valor()));
        contaRepository.save(conta);

        var transacao = new Transacao();
        transacao.setContaDestino(conta);
        transacao.setValor(request.valor());
        transacao.setTipo(Transacao.TipoTransacao.DEPOSITO);
        transacao.setDescricao(request.descricao() != null ? request.descricao() : "Depósito");
        return transacaoRepository.save(transacao);
    }

    @Transactional
    public Transacao sacar(String numeroConta, OperacaoRequest request) {
        var conta = buscarPorNumero(numeroConta);
        if (conta.getSaldo().compareTo(request.valor()) < 0) {
            throw new SaldoInsuficienteException();
        }
        conta.setSaldo(conta.getSaldo().subtract(request.valor()));
        contaRepository.save(conta);

        var transacao = new Transacao();
        transacao.setContaOrigem(conta);
        transacao.setValor(request.valor());
        transacao.setTipo(Transacao.TipoTransacao.SAQUE);
        transacao.setDescricao(request.descricao() != null ? request.descricao() : "Saque");
        return transacaoRepository.save(transacao);
    }

    @Transactional
    public Transacao transferir(String numeroOrigem, TransferenciaRequest request) {
        var origem = buscarPorNumero(numeroOrigem);
        var destino = buscarPorNumero(request.contaDestino());

        if (origem.getSaldo().compareTo(request.valor()) < 0) {
            throw new SaldoInsuficienteException();
        }

        origem.setSaldo(origem.getSaldo().subtract(request.valor()));
        destino.setSaldo(destino.getSaldo().add(request.valor()));
        contaRepository.save(origem);
        contaRepository.save(destino);

        var transacao = new Transacao();
        transacao.setContaOrigem(origem);
        transacao.setContaDestino(destino);
        transacao.setValor(request.valor());
        transacao.setTipo(Transacao.TipoTransacao.TRANSFERENCIA);
        transacao.setDescricao(request.descricao() != null ? request.descricao() : "Transferência");
        return transacaoRepository.save(transacao);
    }

    public List<Transacao> extrato(String numeroConta) {
        var conta = buscarPorNumero(numeroConta);
        return transacaoRepository.findExtratoByContaId(conta.getId());
    }

    private String gerarNumeroConta() {
        String numero;
        do {
            numero = String.format("%08d", new Random().nextInt(99999999));
        } while (contaRepository.findByNumeroConta(numero).isPresent());
        return numero;
    }
}
