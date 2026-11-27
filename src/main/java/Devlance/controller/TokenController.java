package Devlance.controller;

import Devlance.controller.dto.LoginRequest;
import Devlance.controller.dto.LoginResponse;
import Devlance.repository.UsuarioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class TokenController {

    private final JwtEncoder jwtEncoder;
    private final UsuarioRepository usuarioRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public TokenController(JwtEncoder jwtEncoder,
                           UsuarioRepository usuarioRepository,
                           BCryptPasswordEncoder bCryptPasswordEncoder) {
        this.jwtEncoder = jwtEncoder;
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = bCryptPasswordEncoder;
    }

    public ResponseEntity<LoginResponse> login(LoginRequest loginRequest) {

        var user = usuarioRepository.findByNome(loginRequest.nome());

        if (user.isEmpty() || !user.get().isLoginCorreto(loginRequest, passwordEncoder)) {
            throw new BadCredentialsException("Nome ou senha está inválido");
        }

        var now = Instant.now();
        var expiraEm = 300L; // 5 minutos

        var claims = JwtClaimsSet.builder()
                .issuer("meuBackend")
                .subject(user.get().getUsuarioId().toString())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(expiraEm))
                .build();

        var jwtValue = jwtEncoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();

        return ResponseEntity.ok(new LoginResponse(jwtValue, expiraEm));
    }
}
