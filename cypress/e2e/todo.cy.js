/// <reference types="cypress" />

describe('Todolist', () => {

  beforeEach(() => {
    cy.visit('index.html')
  })

  it("ajout de 4 todos puis la suppression de la todo 2. tester le fait qu\’il ne reste plus que 3 todos", () => {
    const todos = ['tache 1', 'tache 2', 'tache 3', 'tache 4']

    todos.forEach((todo) => {
      cy.dataCy('todo-input').type(todo)
      cy.dataCy('todo-submit').click()
    })

    cy.dataCy('todo-delete').should('have.length', 4)
    cy.dataCy('todo-delete').eq(1).click()
    cy.dataCy('todo-delete').should('have.length', 3)
    cy.dataCy('todo-counter').should('have.text', '3')
  })

})
