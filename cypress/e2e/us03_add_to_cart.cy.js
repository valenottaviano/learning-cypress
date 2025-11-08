describe("US03 - Agregar productos al carrito (Flujo completo: Registro + Login + Carrito)", () => {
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
  };

  // Función para hacer login
  const login = (email, password) => {
    cy.visit("/");

    cy.contains("Sign in").click();

    cy.get('input[id="email"]').type(email);
    cy.get('input[id="password"]').type(password);
    cy.get('input[type="submit"]').click();

    cy.get("h1").contains("My account").should("be.visible");
  };

  // Función para agregar producto al carrito
  const addProductToCart = (productName = "Hammer") => {
    // Ir a una categoría
    cy.contains("Categories").click();
    cy.contains("Hand Tools").click();

    // Elegir un producto específico
    cy.contains(productName).click();

    // Agregar al carrito
    cy.contains("Add to cart").click();

    // Mensaje definido en la historia de usuario
    cy.wait(2000);
    cy.contains("Product added to shopping cart.").should("be.visible");
  };

  it("HP: debería completar el flujo completo desde registro hasta carrito con productos", () => {
    // Generar datos únicos para el test
    const timestamp = Date.now();
    const userData = {
      firstName: "Carlos",
      lastName: "Mendez",
      dob: "1990-12-10",
      street: "Calle San Martín 456",
      postalCode: "1000",
      city: "Buenos Aires",
      state: "CABA",
      country: "Argentina",
      phone: "1156789012",
      email: `carlos.mendez${timestamp}@test.com`,
      password: `Password${timestamp}!`,
    };

    // 1) REGISTRO: Registrar un nuevo usuario
    registerUser(userData);

    // 2) LOGIN: Hacer login con las credenciales recién creadas
    login(userData.email, userData.password);

    // 3) AGREGAR PRODUCTO AL CARRITO: Añadir un producto
    addProductToCart("Hammer");

    // 4) VERIFICAR CARRITO: Ir al carrito y verificar contenido
    cy.get('a[data-test="nav-cart"]').click();

    // Verificar que el producto esté listado en el carrito
    cy.contains("Hammer").should("be.visible");

    // Verificar que exista la opción de ir al checkout
    cy.contains("Proceed to checkout").should("be.visible");
  });
});
