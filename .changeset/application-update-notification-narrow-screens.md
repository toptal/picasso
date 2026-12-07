---
'@toptal/picasso-application-update-notification': patch
---

### ApplicationUpdateNotification

- shrink to the width of the notification stack on screens narrower than the notification, so it no longer runs off a phone screen and hides the dismiss button
- apply the `className` prop to the notification; it was accepted but ignored. A class that conflicts with a default one, such as a width, replaces it
