package Devlance.controller;

import org.springframework.web.bind.annotation.GetMapping;

public class MainController {
    @GetMapping("/")
    public String home() {
        return "Main funciona";
    }
}
