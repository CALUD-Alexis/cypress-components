/// <reference types="cypress" />

describe('Modal', () => {

  beforeEach(() => {
    cy.visit('modal.html')
  })

  it('ouverture de la fênetre modale au clique sur display', () => {
    cy.dataCy('modal-overlay').should('not.be.visible')
    cy.dataCy('display').click()
    cy.dataCy('modal-overlay').should('be.visible')
  })

  it('fermeture de la fênetre modale au clique en dehors de la modale', () => {
    cy.dataCy('display').click()
    cy.dataCy('modal-overlay').should('be.visible')
    cy.dataCy('modal-overlay').click(10, 10)
    cy.dataCy('modal-overlay').should('not.be.visible')
  })

  it('la fênetre modale contient un <h2></h2> contenant Lorem Ipsum', () => {
    cy.dataCy('display').click()
    cy.dataCy('modal-title').should('have.text', 'Lorem Ipsum')
  })

})
