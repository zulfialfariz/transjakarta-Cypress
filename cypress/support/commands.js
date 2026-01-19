Cypress.Commands.add('visitWeb', () => {
        cy.visit('/')
        cy.contains('transjakarta').should('be.visible')
    })