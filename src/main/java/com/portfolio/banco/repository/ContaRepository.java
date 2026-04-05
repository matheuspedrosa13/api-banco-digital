package com.portfolio.banco.repository;

import com.portfolio.banco.model.Conta;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ContaRepository extends JpaRepository<Conta, Long> {
    Optional<Conta> findByNumeroConta(String numeroConta);
    Optional<Conta> findByCpf(String cpf);
    boolean existsByCpf(String cpf);
}
