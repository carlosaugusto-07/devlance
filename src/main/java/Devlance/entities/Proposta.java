package Devlance.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tb_propostas")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Proposta {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "proposta_id")
    private Long propostaId;

    private String mensagem;
    private Double valor;
    public StatusProjeto statusProjeto;
}
