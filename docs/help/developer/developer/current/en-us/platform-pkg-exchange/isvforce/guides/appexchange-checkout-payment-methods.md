---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23d127c40c25c711f821f1fddc6ccca4200eea08ce04186bd68927cda5270cff
title: Payment Methods in AgentExchange Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-checkout-payment-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-checkout-payment-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16c5c67403dcd4cb2ae2f904a6167adf12fadebbe6ab566b6ffb93d20508ff5d
products:
  - AppExchange
---

# Payment Methods in AgentExchange Checkout

Checkout supports two payment methods: credit cards and bank account transfers. You can accept one or both payment methods on your listing.

**Audience:** ISV Partners Using Checkout

**important:** Starting January 31, 2025, the Single Euro Payment Area (SEPA) payment method has been disabled for companies based in the European Union. Existing SEPA transactions remain active. For new transactions, you can accept only the credit card method. For more information, see [Salesforce Help](https://help.salesforce.com/s/issue?id=a028c000010EhrLAAS&title=sepa-bank-transfers-arent-available-in-appexchange-checkout).

**note:** Your business address in Stripe determines the type of bank transfers that you can accept. To accept Automated Clearing House (ACH) payments, your company must be based in the United States. If your company is based in the European Union, you can receive payment only through the credit card method.

| Payment Method   | Customers pay with:                                                                                                                     | Notes                                                                                                                                                                                                                                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Credit card      | Visa, MasterCard, American Express, JCB, Discover, or Diners Club credit cards.                                                         | Payments are processed immediately.                                                                                                                                                                                                                                                                         |
| US bank transfer | Checking, savings, or money market accounts from banks based in the United States.<br><br>Payments are processed using the ACH network. | <ul><li>Payments can take up to 5 days to process.</li><li>Your pricing plan in Stripe must be in US dollars (USD).</li><li>Customers must pay with a business bank account. Checkout doesn’t support ACH payments from personal bank accounts.</li><li>Customers must have a US billing address.</li></ul> |
