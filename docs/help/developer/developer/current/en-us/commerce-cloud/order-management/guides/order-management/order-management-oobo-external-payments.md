---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfa8107c4b50586788d8e338eac783fe036a910de5e83e659acb9aaa32619b23
title: Order on Behalf Of for External Payments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/order-management/guides/order-management/order-management-oobo-external-payments.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-order-management/guide/order-management-oobo-external-payments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5db79a756aa1cd7b7e4d297336b7d73de250f20cfb75c63740d20ca70f832c3
products:
  - Salesforce Order Management
---

# Order on Behalf Of for External Payments

To support payment flows with non-tokenized payments, configure the External Payment Mode flow. This flow bypasses the tokenized payment flow and calls Payment Authorize directly.

Before creating a flow for external payments, make sure Order on Behalf Of is properly configured. See [Configure Order on Behalf Of](https://help.salesforce.com/s/articleView?id=commerce.om_order_on_behalf_of_overview_oobo.htm&type=5).

To start creating the flow for external payments, download the [External Payments Package](https://sfdc.co/ExternalPaymentOOBO).

Set the flow global variable **externalPaymentMode** to true.

Add a screen to the Order on Behalf Of UI flow to manage payments. We provide one you can use, or you can create your own page. If you're creating your own screen, ensure that it lets your representatives capture payment details and billing addresses.

After you've added this screen to your flow, call the **PaymentAuthorize** invocable from the outputs of that screen. Construct the input for the PaymentAuthorize in the flow.

Finally, update the billing details in the webcart using the flow Update Records action. Input BillingDetails from the new payment screen and input the PaymentMethod and PaymentGroup from the PaymentAuthorize Invocable.

