describe("US02 - Login de usuario", () => {
  it("HP: debería iniciar sesión con credenciales válidas", () => {
    cy.visit("/");

    cy.contains("Sign in").click();

    cy.get('input[id="email"]').type("juan.perez1762620064325@test.com");
    cy.get('input[id="password"]').type("Password1762620064325!");

    cy.get('input[type="submit"]').click();

    cy.contains("My account").should("be.visible");
  });

  it("NEG: debería mostrar error con email o password inválidos", () => {
    cy.visit("/");

    cy.contains("Sign in").click();

    cy.get('input[id="email"]').type("juan.perez1762620064325@test.com");
    cy.get('input[id="password"]').type("Password1762620064325(mal)!");

    cy.get('input[type="submit"]').click();

    cy.contains("Invalid email or password").should("be.visible");
  });
});
