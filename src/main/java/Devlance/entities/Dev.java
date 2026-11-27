package Devlance.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.Optional;
import java.util.UUID;

@Entity
@Table(name = "tb_devs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Dev {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "dev_id")
    private UUID devId;

    @Column(unique = true)
    private String nome;
    private String senha;
    private String email;

    @ManyToOne
    @JoinTable(name = "usuario_id")
    private Usuario usuarios;

    public void setUsuarios(Optional<Usuario> usuarioDev) {

    }
}
