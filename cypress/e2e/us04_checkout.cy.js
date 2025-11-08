describe("US04 - Realizar compra de pedido (Flujo completo: Registro + Login + Compra)", () => {
  // Función para registrar un nuevo usuario
  const registerUser = (userData) => {
    cy.visit("/");

    cy.contains("Sign in").click();
    cy.contains("Register your account").click();

    cy.get('input[id="first_name"]').type(userData.firstName);
    cy.get('input[id="last_name"]').type(userData.lastName);
    cy.get('input[id="dob"]').type(userData.dob);
    cy.get('input[id="street"]').type(userData.street);
    cy.get('input[id="postal_code"]').type(userData.postalCode);
    cy.get('input[id="city"]').type(userData.city);
    cy.get('input[id="state"]').type(userData.state);
    cy.get('select[id="country"]').select(userData.country);
    cy.get('input[id="phone"]').type(userData.phone);
    cy.get('input[id="email"]').type(userData.email);
    cy.get('input[id="password"]').type(userData.password);

    cy.get('button[type="submit"]').click();

    cy.wait(5000);
  };

  // Función para hacer login
  const login = (email, password) => {
    cy.visit("/");

    cy.contains("Sign in").click();

    cy.get('input[id="email"]').type(email);
    cy.get('input[id="password"]').type(password);
    cy.get('input[type="submit"]').click();

    cy.wait(10000);
    cy.get("h1").contains("My account").should("be.visible");
  };

  // Función para agregar producto al carrito
  const addProductToCart = () => {
    // Ir a una categoría
    cy.contains("Categories").click();
    cy.contains("Hand Tools").click();

    // Elegir un producto
    cy.contains("Hammer").click();

    // Agregar al carrito
    cy.contains("Add to cart").click();

    cy.wait(2000); // Esperar a que aparezca el mensaje
    cy.contains("Product added to shopping cart.").should("be.visible");
  };

  it("HP: debería completar todo el flujo desde registro hasta compra exitosa", () => {
    // Generar datos únicos para el test
    const timestamp = Date.now();
    const userData = {
      firstName: "Maria",
      lastName: "Rodriguez",
      dob: "1995-08-15",
      street: "Avenida Siempre Viva 742",
      postalCode: "5000",
      city: "Córdoba",
      state: "Córdoba",
      country: "Argentina",
      phone: "3514567890",
      email: `maria.rodriguez${timestamp}@test.com`,
      password: `Password${timestamp}!`,
    };

    // 1) REGISTRO: Registrar un nuevo usuario
    registerUser(userData);

    // 2) LOGIN: Hacer login con las credenciales recién creadas
    login(userData.email, userData.password);

    // 3) AGREGAR PRODUCTO: Añadir un producto al carrito
    addProductToCart();

    // 4) IR AL CARRITO: Navegar al carrito de compras
    cy.get('a[data-test="nav-cart"]').click();

    // Verificar que el producto esté en el carrito
    cy.contains("Hammer").should("be.visible");

    // 5) INICIAR CHECKOUT: Proceder al checkout
    cy.contains("Proceed to checkout").click();

    // Verificar que estamos en la pantalla de billing address
    cy.contains("Billing address").should("be.visible");

    // 6) CONTINUAR AL PAGO: Avanzar desde billing hacia pago
    cy.contains("Proceed to checkout").click();

    // 7) SELECCIONAR MÉTODO DE PAGO: Elegir forma de pago
    cy.contains("Payment").should("be.visible");

    // Seleccionar el primer método de pago disponible
    cy.get('input[type="radio"]').first().check();

    // 8) CONFIRMAR COMPRA: Finalizar la transacción
    cy.contains("Confirm").click();

    // 9) VERIFICAR ÉXITO: Confirmar que la compra fue exitosa
    cy.contains("Payment was successful").should("be.visible");
  });
});
