---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4a3fe126abc0a978a95654356b9a5970232912cc6405e2c0f2fdeed48f1b072
title: Tax Integration Core Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-tax-core.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-tax-core.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a1eb378556e8727bc2a65542715b83b1e5c18f736eab50a8c92aa4a0b7c19b6
products:
  - Salesforce Billing
---

# Tax Integration Core Classes

Your tax engine references these classes to manage tax information with Salesforce Billing. They can't be modified.

The following are the `blng` namespace classes required for integrating Salesforce Billing with an external tax engine.

-   **[TaxParameters Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/taxparameters/apex-class-blng-taxparameters.md#taxparameters-class)**  


    Contains a list of setters to populate the data needed for a tax calculation. The data is passed in the tax callout.

-   **[TaxResults Class](https://developer.salesforce.com/docs/revenue/billing-developer/guide/taxresults/apex-class-blng-taxresults.md#taxresults-class)**  


    Contains a list of setter methods to populate the data returned from a tax callout. The data is passed back to Salesforce Billing from the tax connector.

-   **[TaxEngines Interface](https://developer.salesforce.com/docs/revenue/billing-developer/guide/taxengines/apex-interface-blng-taxengines.md#taxengines-interface)**  


    Your tax engine implements this interface. It contains methods for calculating tax, clearing in-memory entities from the previous call, and clearing legal references from the previous call.


