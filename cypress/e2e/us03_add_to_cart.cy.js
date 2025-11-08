describe("US03 - Agregar productos al carrito", () => {
  it("HP: debería agregar un producto al carrito y mostrarlo correctamente", () => {
    cy.visit("/");

    // Ir a una categoría (ajustá el texto según el menú real: "Hand tools", "Tools", etc.)
    cy.contains("Categories").click();
    cy.contains("Hand Tools").click();

    // Elegir un producto específico (usá un nombre real del sitio)
    cy.contains("Hammer").click();

    // Agregar al carrito
    cy.contains("Add to cart").click();

    // Mensaje definido en la historia de usuario
    cy.wait(3000);
    cy.contains("Product added to shopping cart.").should("be.visible");

    // Ir al carrito: puede ser un link o botón con texto "Cart" o similar
    cy.get('a[data-test="nav-cart"]').click();

    // Verificar que el producto esté listado en el carrito
    cy.contains("Hammer").should("be.visible");

    // Verificar que exista la opción de ir al checkout
    cy.contains("Proceed to checkout").should("be.visible");
  });
});
