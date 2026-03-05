describe("probandoapis", () => {
    it("probandoapis", () => {
        cy.request("https://jsonplaceholder.typicode.com/posts/1")
        .its("status")
        .should("equal", 200)
        })
        it("probandoapis", () => {
            cy.request("https://jsonplaceholder.typicode.com/posts/1")
           .then(response => {
            expect(response.status).to.equal(200)
            expect(response.body).to.not.be.null
            })
            })
    })