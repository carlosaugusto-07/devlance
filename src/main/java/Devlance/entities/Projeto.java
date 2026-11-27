package Devlance.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.Date;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "tb_projetos")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Projeto {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "projeto_id")
    private UUID projetoId;

    private String titulo;
    private String descricao;
    private String area;
    private String requisitos;
    private Double orcamento;
    private Date prazo;

    @ManyToOne
    @JoinColumn(name = "empresa_id")
    private Empresa empresa;

    @Enumerated(EnumType.STRING)
    private StatusProjeto status;
}
