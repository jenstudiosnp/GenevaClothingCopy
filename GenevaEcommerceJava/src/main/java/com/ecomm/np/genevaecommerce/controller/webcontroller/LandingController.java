package com.ecomm.np.genevaecommerce.controller.webcontroller;

import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@RestController
public class LandingController {

    @GetMapping(value = "/", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getIndex() throws IOException {
        Resource resource = new ClassPathResource("static/index.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/sign-in", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getLoginPage() throws IOException {
        Resource resource = new ClassPathResource("static/login.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/share", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getSharePage() throws IOException {
        Resource resource = new ClassPathResource("static/share.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/sign-up", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getSignUpPage() throws IOException {
        Resource resource = new ClassPathResource("static/signup.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }


    @GetMapping(value = "/cart", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getCartPage() throws IOException {
        Resource resource = new ClassPathResource("static/cart.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/wishList", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getWishListPage() throws IOException {
        Resource resource = new ClassPathResource("static/wishlist.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }


    @GetMapping(value = "/shop", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getShopPage() throws IOException {
        Resource resource = new ClassPathResource("static/shop.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/reset-password", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getResetPassPage() throws IOException {
        Resource resource = new ClassPathResource("static/passwordreset.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/sign-up/verify", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getVerifyPage() throws IOException {
        Resource resource = new ClassPathResource("static/verification.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/update/address", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getUpdatePage() throws IOException {
        Resource resource = new ClassPathResource("static/update.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/order-view", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getOrderViewPage() throws IOException {
        Resource resource = new ClassPathResource("static/orderview.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/order-history", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getOrderHistoryPage() throws IOException {
        Resource resource = new ClassPathResource("static/orderhistory.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/order-now/checkout", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getCheckoutPage() throws IOException {
        Resource resource = new ClassPathResource("static/checkout.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }

    @GetMapping(value = "/item", produces = MediaType.TEXT_HTML_VALUE)
    public ResponseEntity<String> getItemPage() throws IOException {
        Resource resource = new ClassPathResource("static/item.html");
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_HTML)
                .body(content);
    }
}
