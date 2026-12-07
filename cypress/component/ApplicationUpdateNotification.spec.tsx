import React from 'react'
import { Button, ApplicationUpdateNotification } from '@toptal/picasso'
import { useNotifications } from '@toptal/picasso-notification'
import { getHappoTargets } from '@toptal/picasso-test-utils'

const ApplicationUpdateNotificationExample = ({
  dismissable,
}: {
  dismissable?: boolean
}) => {
  const { showCustom } = useNotifications()

  return (
    <Button
      data-testid='trigger'
      variant='secondary'
      onClick={() =>
        showCustom(
          <ApplicationUpdateNotification
            data-testid='application-update-notification'
            dismissable={dismissable}
            actions={onClose => (
              <ApplicationUpdateNotification.Actions>
                <Button data-testid='update-later-btn' onClick={onClose}>
                  Update Later
                </Button>
              </ApplicationUpdateNotification.Actions>
            )}
          />,
          {
            persist: true,
          }
        )
      }
    >
      Show App Update Notification
    </Button>
  )
}

const component = 'ApplicationUpdateNotification'

const [phoneHappoTarget] = getHappoTargets([375])

const expectToBeWithinPhoneScreen = ($element: JQuery<HTMLElement>) => {
  const { left, right } = $element[0].getBoundingClientRect()

  expect(left).to.be.at.least(0)
  expect(right).to.be.at.most(phoneHappoTarget.width)
}

describe('ApplicationUpdateNotification', () => {
  it('renders notification when click on trigger', () => {
    cy.mount(<ApplicationUpdateNotificationExample />)

    cy.getByTestId('trigger').click()
    cy.get('body').happoScreenshot({
      component,
      variant: 'default/after-triggered',
    })
  })

  it('renders notification when click on trigger and close when click on notification button', () => {
    cy.mount(<ApplicationUpdateNotificationExample />)

    cy.getByTestId('trigger').click()
    cy.getByTestId('application-update-notification').should('be.visible')

    cy.getByTestId('update-later-btn').click()

    cy.getByTestId('application-update-notification').should('not.be.visible')
  })

  describe('when the screen is narrower than the notification', () => {
    beforeEach(() => {
      cy.viewport(phoneHappoTarget.width, 667)

      cy.mount(<ApplicationUpdateNotificationExample dismissable />)

      cy.getByTestId('trigger').click()
    })

    it('keeps the dismiss button within the screen', () => {
      cy.getByTestId('btn-dismiss').should(expectToBeWithinPhoneScreen)

      cy.get('body').happoScreenshot({
        component,
        variant: `dismissable/${phoneHappoTarget.width}-after-triggered`,
        targets: [phoneHappoTarget],
      })
    })
  })
})
