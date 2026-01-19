const layanan = [
  { name: 'Angkutan Pengumpan', path: '/layanan/angkutan-pengumpan' },
  { name: 'BRT', path: '/layanan/brt' },
  { name: 'Mikrotrans', path: '/layanan/mikrotrans' },
  { name: 'Royaltrans', path: '/layanan/royaltrans' },
  { name: 'Transjakarta Cares', path: '/layanan/transjakarta-cares' },
  { name: 'Wisata', path: '/layanan/wisata' },
]

describe('Check All Layanan TransJakarta', () => {

  beforeEach(() => cy.visit('/layanan'))

  layanan.forEach(l => {
    it(`Membuka Layanan "${l.name}"`, () => {
      cy.contains('.row#layanan .nama', l.name).click()
      cy.url().should('eq', Cypress.config('baseUrl') + l.path)
    })
  })

})
