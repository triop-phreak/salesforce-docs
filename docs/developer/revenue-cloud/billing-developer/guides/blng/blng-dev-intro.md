---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7039e400ed2f3fd0c4888904f4e4be39b0a52482b0c369360cae5b72e837631
title: Salesforce Billing Developer Guides & Lightning Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/blng-dev-intro.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a8c9c7a808ce1e13da6d1d2cfe50028f9160f1e49158191a095cbb3e6ef14fc
products:
  - Salesforce Billing
---

# Salesforce Billing Developer Guides & Lightning Components

Want to get started developing with Salesforce Billing? Check out developer guides, plugins, and Lightning components.

**note:** The documentation in this developer guide is for the Salesforce Billing managed package. If you're looking for developer documentation for Revenue Cloud, see [Get Started with Revenue Cloud Developer Resources](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/rlm_get_started.htm).

-   **[Salesforce Billing Payment Gateway Developer Guide](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-gateway-intro.md)**  


    Use Salesforce Billing gateway API to enable communication between Salesforce Billing and external payment gateways. Salesforce Billing can integrate with payment gateways that process credit card and ACH transactions. While we provide several default integration options, you can also use our payment gateway API to support custom integrations.

-   **[Salesforce Billing Tax Integration Developer Guide](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-tax-intro.md)**  


    Use Salesforce Billing tax integration API to enable communication between Salesforce Billing and external tax engines.

-   **[Revenue Recognition Service Developer Guide](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-revenuerecognition-intro.md)**  


    Salesforce Billing Revenue Recognition API lets you run revenue recognition for any Salesforce object in response to triggers, process builders, and REST API calls. The service uses Salesforce Billing revenue recognition rules, treatments, and distribution methods to create a revenue schedule and transaction hierarchy.

-   **[Hosted Card Payments Lightning Component](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-cardpayment-component.md)**  


    The `force:cardPayment` (Hosted Card Payments) component provides a user interface in a hosted payment page that uses Salesforce Billing to collect card payment information, make a payment, or perform both actions. Salesforce stores and processes the customer card information under PCI-compliant standards. You can host the payment page in an Experience Cloud site Page or Lightning Page.

-   **[REST API for Converting Invoice Lines with Negative Balances](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-negative-il-conversion-rest.md)**  


    Use the REST API service `blng__NegativeInvoiceToCreditNoteAction` to evaluate invoices in bulk and create credit notes for each invoice containing invoice lines with negative balances.

-   **[Set Up Standalone Orders with API](https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-standalone-orders-setup.md)**  


    Manage your orders and order products in Salesforce and Salesforce Billing without first creating a CPQ quote. We call this type of order a standalone order. They’re useful if you manage your quotes and opportunities in an external platform but plan to use Salesforce Billing for order management and billing.

-   **[Salesforce Billing Apex Reference](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-apex-reference-overview.md)**  


    Salesforce Billing provides the blng namespace that contains classes to manage credit applications.


