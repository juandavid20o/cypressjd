//ejercicio 1
describe("Prueba de titulo", () => {
    it("verificar titulo", () => {
        cy.visit("https://example.cypress.io/")
        cy.title().should("include", "Cypress")
    })
})