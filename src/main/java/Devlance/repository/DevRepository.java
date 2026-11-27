package Devlance.repository;

import Devlance.entities.Dev;
import Devlance.entities.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface DevRepository extends JpaRepository<Dev, UUID> {

    Optional<Dev> findByNome(String nome);
}
