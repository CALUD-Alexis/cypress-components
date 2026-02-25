/// <reference types="cypress" />

describe('Scroll to Top', () => {

  beforeEach(() => {
    cy.visit('scroll-to-top.html')
  })

  it('apparition du bouton "scroll-to-top" en bas à droite lorsqu’on scroll vers le bas', () => {
    cy.dataCy('scroll-to-top').should('not.be.visible')
    cy.dataCy('scroll-btn').click()
    cy.dataCy('scroll-to-top', { timeout: 3000 }).should('be.visible')
  })

  it('retour en haut de la page et la disparition du bouton "scroll-to-top" lors du clique sur celui-ci', () => {
    cy.dataCy('scroll-btn').click()
    cy.dataCy('scroll-to-top', { timeout: 3000 }).should('be.visible')
    cy.dataCy('scroll-to-top-btn').click()
    cy.window().its('scrollY').should('equal', 0)
    cy.dataCy('scroll-to-top', { timeout: 3000 }).should('not.be.visible')
  })

})
