package Devlance.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.Set;

@Entity
@Table(name = "tb_avaliacoes")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Avaliacao {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    @Column(name = "avalicacao_id")
    private Long avaliacaoId;

    private Integer nota;
    private String comentario;

    @ManyToOne
    @JoinTable(name = "usuario_id")
    private Usuario autor;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario avaliado;

    @OneToOne
    @JoinColumn(name = "projeto_id")
    private Projeto projeto;
}
