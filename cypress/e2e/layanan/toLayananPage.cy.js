describe('TransJakarta Layanan Page', () => {

  beforeEach(() => {
    cy.visit('')
  })

  it('Membuka halaman layanan dari navbar dan memeriksa Url', () => {
    cy.get('nav')
      .should('exist')
      .and('be.visible')
      .contains('Layanan')
      .click()
    cy.url().should('eq', Cypress.config('baseUrl') + '/layanan')
  })

  it('Membuka halaman layanan dari "Semua Layanan" dan memeriksa Url', () => {
    cy.contains('Semua Layanan')
      .click()
    cy.url().should('eq', Cypress.config('baseUrl') + '/layanan')
  })

})
