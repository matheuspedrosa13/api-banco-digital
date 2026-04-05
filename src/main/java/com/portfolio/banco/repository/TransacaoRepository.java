package com.portfolio.banco.repository;

import com.portfolio.banco.model.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TransacaoRepository extends JpaRepository<Transacao, Long> {

    @Query("""
        SELECT t FROM Transacao t
        WHERE t.contaOrigem.id = :contaId OR t.contaDestino.id = :contaId
        ORDER BY t.realizadaEm DESC
    """)
    List<Transacao> findExtratoByContaId(@Param("contaId") Long contaId);
}
