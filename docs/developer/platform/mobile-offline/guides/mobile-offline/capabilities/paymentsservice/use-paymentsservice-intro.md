---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6989b94d81c34427a008097ed9be98627922e97bbd9d27aabd0895eb8b509dfa
title: PaymentsService User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/paymentsservice/use-paymentsservice-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-paymentsservice-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb17a4a3e88d96bbaf63231e8b0ab1226e55563c4b01949f43c65a2cca13d075
products:
  - Mobile App
---

# PaymentsService User Experience

Your component can deliver any user experience you want, but you must follow a common flow for any component that calls for a Payment Service.

The user performs an action that triggers a collect payment flow. The operating system provides messages for the user to tap their credit card in the right direction. If the collect payment method isn’t successful, the plug-in provides an error message. If it’s successful, a PaymentIntent object is returned to the user, so they can perform any other follow-up actions on the Stripe dashboard, such as refund or cancel the payment, if needed.
