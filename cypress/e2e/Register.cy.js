import fixData from '../fixtures/fixButtons.json';


describe('Register user', () => {
  beforeEach(() => {
    cy.RegisterPage()
  })

  it('registerCorrectUser', () => {
    cy.RegisterRandName()
    cy.RegisterRandMail()
    cy.RegisterRandPinAndPhone()
    cy.RegisterRandPassword()
    cy.RegisterApprove()
    cy.get(fixData.goHome404).click() 
    cy.get(fixData.successfulLoginAssertion).should('have.text', fixData.myProfileLogin);
  })


  it('registerEmptyParameter', () => {
    cy.RegisterApprove()
    cy.get(fixData.fieldError1)
      .should('contain.text', fixData.fillField); //შესავსებია სახელი!
    cy.get(fixData.fieldError2)
      .should('contain.text', fixData.fillField); //შესავსებია იმეილი!
    cy.get(fixData.fieldError3)
      .should('contain.text', fixData.fillField); //შესავსებია პირადი ნომერი!
    cy.get(fixData.fieldError4)
      .should('contain.text', fixData.fillField); //შესავსებია ტელეფონი!
    cy.get(fixData.fieldError5)
      .should('contain.text', fixData.fillField); //შესავსებია პაროლი!
  })


  it('registerIncorrectEmailFormat', () => {
    cy.RegisterRandName()
    cy.get(fixData.registerFormEmail).type(fixData.registerEmailErrorFormat)
    cy.RegisterRandPinAndPhone()
    cy.RegisterRandPassword()
    cy.RegisterApprove()
    cy.get(fixData.registerForm).should('be.visible');
  })


  it('registerAlreadyRegisterUser', () => {
    cy.getRandomName().then((name) => {
      cy.get(fixData.registerFormName).type(name);
    });
    cy.get(fixData.registerFormEmail).type(fixData.correctUserEmail)
    cy.RegisterRandPinAndPhone()
    cy.RegisterRandPassword()
    cy.RegisterApprove()
    cy.get(fixData.fieldError2)
      .should('contain.text', fixData.registerAlreadyUseError);
  })





  it('registerDifferentPassword', () => {
    cy.RegisterRandName()
    cy.RegisterRandMail()
    cy.RegisterRandPinAndPhone()
    cy.getRandomPassword().then((password) => {
      cy.get(fixData.registerFormPassword).type(password);
    });
    cy.getRandomPassword().then((password) => {
      cy.get(fixData.registerFormPasswordAgain).type(password);
    });
    cy.RegisterApprove()
    cy.get(fixData.fieldError5)
      .should('contain.text', fixData.registerPassNotSame);
  })


  it('registerShortPassword', () => {
    cy.RegisterRandName()
    cy.RegisterRandMail()
    cy.RegisterRandPinAndPhone()
    cy.get(fixData.registerFormPassword).type(fixData.registerShortPassword)
    cy.get(fixData.registerFormPasswordAgain).type(fixData.registerShortPassword)
    cy.RegisterApprove()
    cy.get(fixData.fieldError5).should('contain.text', fixData.registerPassMustLonger);
  })


  it('registerEmptyPassword', () => {
    cy.RegisterRandName()
    cy.RegisterRandMail()
    cy.RegisterRandPinAndPhone()
    cy.get(fixData.registerFormPassword).type(' ')
    cy.get(fixData.registerFormPasswordAgain).type(' ')
    cy.RegisterApprove()
    cy.get(fixData.fieldError5).should('contain.text', fixData.fillField);
  })



  it('registerLongName', () => {
    cy.getLongName().then((longName) => {
      cy.get(fixData.registerFormName).type(longName);
    });
    cy.RegisterRandMail()
    cy.RegisterRandPinAndPhone()
    cy.RegisterRandPassword()
    cy.RegisterApprove()
    cy.get(fixData.goHome404).click()
    cy.get(fixData.registerBody).then($body => {
      if ($body.find(fixData.registerLogErrorFind).length > 0) {
        Cypress.log(fixData.registerLogNoError);
      } else {
        Cypress.log(fixData.registerLogError);
      }
    });
  })


  it('registerduplicateNameSamePassword', () => {
    cy.get(fixData.registerFormName).type(fixData.correctUserName)
    cy.RegisterRandMail()
    cy.RegisterRandPinAndPhone()
    cy.RegisterRandPassword()
    cy.RegisterApprove()
    cy.get(fixData.goHome404).click() 
    cy.get(fixData.successfulLoginAssertion).should('have.text', fixData.myProfileLogin);
  })
})


//qa
