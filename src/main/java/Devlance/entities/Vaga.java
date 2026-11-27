package Devlance.entities;


import jakarta.persistence.*;
import lombok.*;

import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "tb_vagas")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Vaga {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    @Column(name = "vaga_id")
    private UUID vagaId;

    @ManyToOne
    @JoinColumn(name = "empresa_id")
    private Empresa empresa;
    private String titulo;
    private String descricao;
    private String requisitos;
    private String area;
    private String localizacao;

    @OneToOne
    @JoinColumn(name = "projeto_id")
    private Projeto projeto;

    @Enumerated(EnumType.STRING)
    private TipoVaga tipo;
}
