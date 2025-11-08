describe("US01 - Registro de usuario", () => {
  it("HP: debería registrar un usuario nuevo correctamente", () => {
    cy.visit("/");

    cy.contains("Sign in").click();
    cy.contains("Register your account").click();

    const rand = Date.now();

    cy.get('input[id="first_name"]').type("Juan"); // First name
    cy.get('input[id="last_name"]').type("Perez"); // Last name
    cy.get('input[id="dob"]').type("1999-05-25"); // yyyy-mm-dd
    cy.get('input[id="street"]').type("Calle Falsa 123"); // Street
    cy.get('input[id="postal_code"]').type("4000"); // Postal code
    cy.get('input[id="city"]').type("San Miguel de Tucumán"); // City
    cy.get('input[id="state"]').type("Tucumán"); // State
    cy.get('select[id="country"]').select("Argentina"); // Country
    cy.get('input[id="phone"]').type("3815555555"); // Phone
    cy.get('input[id="email"]').type(`juan.perez${rand}@test.com`); // Email
    cy.get('input[id="password"]').type(`Password${rand}!`); // Password

    cy.get('button[type="submit"]').click();
  });

  it("NEG: debería mostrar error cuando falta el First name", () => {
    cy.visit("/");

    cy.contains("Sign in").click();
    cy.contains("Register your account").click();

    const rand = Date.now();

    // NO completamos first_name a propósito
    cy.get('input[id="last_name"]').type("Perez");
    cy.get('input[id="dob"]').type("1999-05-25");
    cy.get('input[id="street"]').type("Calle Falsa 123");
    cy.get('input[id="postal_code"]').type("4000");
    cy.get('input[id="city"]').type("San Miguel de Tucumán");
    cy.get('input[id="state"]').type("Tucumán");
    cy.get('select[id="country"]').select("Argentina");
    cy.get('input[id="phone"]').type("3815555555");
    cy.get('input[id="email"]').type(`juan.perez${rand}@test.com`);
    cy.get('input[id="password"]').type(`Password${rand}!`);

    cy.get('button[type="submit"]').click();

    cy.contains("First name is required").should("be.visible");
  });
});
