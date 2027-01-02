---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c91238cbdbdcc1166efce1ab8f5046f750384094202431e3abc66be04d2ce80
title: Payment Method Handling for Guest Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-guest-user-payment-method-handling.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-guest-user-payment-method-handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce6746889daaddf8ff16dffe1e2497304b712e4e98e59814e0492a19ed4b7c7
products:
  - Salesforce Billing
---

# Payment Method Handling for Guest Users

The Billing package automatically creates PaymentMethod objects when processing payments from guest users through the Lightning Platform Payment site.

You don't need to create PaymentMethod records in your PaymentGateway package code. The Billing package handles these tasks.

-   Creation of PaymentMethod objects for guest user transactions
-   Association of payment methods with the appropriate customer records
-   Management of payment method lifecycle based on the **Save credit card details** setting

Keep these considerations in mind when the **Save credit card details** package setting is disabled.

-   The Billing package still creates a PaymentMethod object for the transaction.
-   The payment method is used for the current transaction only.
-   The payment method may not be accessible to the guest user for future transactions, depending on your configuration.
-   No additional code is required in your PaymentGateway package to handle this scenario.

Keep these considerations in mind when fields related to saving payment methods are absent from the payment form or not selected by the user.

-   The Billing package automatically determines whether to persist the PaymentMethod object based on the package settings and transaction context.
-   Your PaymentGateway package code doesn't need to check for the presence of these fields or handle their absence.
-   The Billing package manages the PaymentMethod object creation and persistence logic internally.

