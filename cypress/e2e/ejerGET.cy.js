describe("pruebas de api", () => {
    it("probandoapis", () => {
        cy.request("GET", "https://jsonplaceholder.typicode.com/users")
       .then(response => {
        expect(response.status).to.equal(200)
        expect(response.body).to.have.length(10)
       
        })
        })
})