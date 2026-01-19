describe('TransJakarta Homepage', () => {

    it('Membuka homepage dan memeriksa URL', () => {
      cy.visit('')
      cy.url().should('eq', Cypress.config('baseUrl') + '/')
    })

    it('Memastikan logo TransJakarta terlihat', () => {
      cy.visit('')
      cy.get('img[src="https://transjakarta.co.id/aset/gambar/TJ-Putih.png"]')
        .should('be.visible')
    })

    it('Membuka menu utama', () => {
      cy.visit('')
      cy.get('nav') // navbar
        .should('exist')
        .and('be.visible')
    })

    it('Memeriksa list "Layanan" ada di homepage', () => {
      cy.visit('')
      cy.contains('Layanan').should('be.visible')
    })

    it('Memastikan footer terlihat', () => {
      cy.visit('')
      cy.get('footer').should('be.visible')
    })

})

