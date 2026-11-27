package Devlance.config;


import Devlance.entities.Dev;
import Devlance.entities.Usuario;
import Devlance.repository.DevRepository;
import Devlance.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

@Configuration
public class AdminUserConfig implements CommandLineRunner {

    private UsuarioRepository usuarioRepository;
    private DevRepository devRepository;
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    public AdminUserConfig(UsuarioRepository usuarioRepository,
                           DevRepository devRepository,
                           BCryptPasswordEncoder bCryptPasswordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.devRepository = devRepository;
        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        String senhaInicial = System.getenv("DEVLANCE_DEV_PASSWORD");
        if (senhaInicial == null || senhaInicial.isBlank()) {
            System.out.println("Defina DEVLANCE_DEV_PASSWORD para criar o usuário inicial.");
            return;
        }

        var usuarioDev = usuarioRepository.findByNome(Usuario.Values.DEV.name()); //tipo desse usuario é DEV

        var userDev = devRepository.findByNome("dev"); // busca o nome do desenvolvedor

        userDev.ifPresentOrElse(

                dev -> {
                    System.out.println("dev ja existe");
                },
                () -> {
                    var dev = new Dev();
                    dev.setNome("dev");
                    dev.setEmail("teste@teste.com");
                    dev.setSenha(bCryptPasswordEncoder.encode(senhaInicial));
                    dev.setUsuarios(usuarioDev);
                    devRepository.save(dev);
                    System.out.println("Dev cadastrado com sucesso!");
                }
        );
    }
}
