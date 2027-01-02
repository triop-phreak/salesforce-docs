---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 217436fb69ef01e3e61e165194f8c24d8d64e1ff51c192c706145bbb3132edec
title: Guidelines for the Hosted Card Payments Lightning Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/blng-dev-cardpayment-component-guidelines.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-cardpayment-component-guidelines.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebb0d72b140db5925ce89e0c271b77bff79392d87270bc8885fd4f8b61f4cedb
products:
  - Salesforce Billing
---

# Guidelines for the Hosted Card Payments Lightning Component

When you set up the wrapper and design for your hosted payment component, consider important guidelines.

|Required Editions|
|-----------------|
|Available in: Salesforce Billing Winter ‘20 and later|

-   Customers can pay only against an account.
-   In multicurrency orgs, customers can make payments only in the account’s currency. In single-currency orgs, the component uses the org's currency. When handling currency, the component retrieves SavePaymentCard or PaymentSale’s currency from the customer’s account. It won’t accept CurrencyIsoCode as an input parameter.
-   Component field positions can’t be changed.
-   The component doesn’t support custom fields.
-   To prevent fraudulent activity, we recommend developing guardrails around the users that can access your payments page. We also recommend that your payments page is not the first page in your Experience Cloud site or Lightning page.

