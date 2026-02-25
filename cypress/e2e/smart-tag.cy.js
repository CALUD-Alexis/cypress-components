/// <reference types="cypress" />

describe('Smart Tag', () => {

  beforeEach(() => {
    cy.visit('smart-tag.html')
  })

  it('apparition du tag au survol du bouton "See more"', () => {
    cy.dataCy('smart-tag').should('not.be.visible')
    cy.dataCy('see-more').trigger('mouseover')
    cy.dataCy('smart-tag').should('be.visible')
  })

  it('disparition du tag à la sortie du survol du bouton "See more"', () => {
    cy.dataCy('see-more').trigger('mouseover')
    cy.dataCy('smart-tag').should('be.visible')
    cy.dataCy('title').trigger('mouseover')
    cy.dataCy('smart-tag').should('not.be.visible')
  })

})
