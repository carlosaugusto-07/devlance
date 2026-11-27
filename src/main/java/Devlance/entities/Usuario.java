package Devlance.entities;


import Devlance.controller.dto.LoginRequest;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.sql.ast.tree.insert.Values;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Entity
@Table(name = "tb_usuarios")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "usuario_id")
    private Long usuarioId;
    private String nome;
    private String senha;

    public boolean isLoginCorreto(LoginRequest loginRequest, PasswordEncoder passwordEncoder) {
        return passwordEncoder.matches(loginRequest.senha(), this.senha);
    }

    public Object getUsuarioId() {
        return usuarioId;
    }

    @Getter @NoArgsConstructor @AllArgsConstructor
    public enum Values {
        DEV(),
        EMPRESA();

        long usuarioId;
    }
}
