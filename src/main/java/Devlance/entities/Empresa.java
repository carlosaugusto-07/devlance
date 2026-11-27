package Devlance.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "tb_empresas")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Empresa {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "empresa_id")
    private UUID empresaId;

    @Column(unique = true)
    private String nome;
    private String senha;
    private String email;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuarios;

}
