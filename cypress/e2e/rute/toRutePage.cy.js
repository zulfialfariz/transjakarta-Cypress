describe('TransJakarta Layanan Page', () => {

    it('Membuka halaman rute dari navbar dan memeriksa Url', () => {
        cy.visit('')
        cy.get('nav')
          .should('exist')
          .and('be.visible')
          .contains('Rute')
          .click()
        cy.url().should('eq', Cypress.config('baseUrl') + '/rute')
    })

})
