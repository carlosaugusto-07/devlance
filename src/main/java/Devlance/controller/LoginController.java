package Devlance.controller;

import Devlance.controller.dto.LoginRequest;
import Devlance.controller.dto.LoginResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class LoginController {

    private final TokenController tokenController;

    public LoginController(TokenController tokenController) {
        this.tokenController = tokenController;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        return tokenController.login(loginRequest);
    }
}
