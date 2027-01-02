---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ef8ca5510804dfa171bbad04df006ef48eec8d87a75b3769d562acaa06f9f85
title: Insurance Policy Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/standard-objects/insurance-policy-standard-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-standard-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b76cce12f03b291cbef4205141e8ab251d313ccff18e8d08e2ddedd2a12726e
products:
  - Insurance
---

# Insurance Policy Standard Objects

The Insurance Policy data model provides objects and fields to manage insurance policy transactions.

-   **[InsProductClauseVariableMap](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-insproductclausevariablemap.md)**  


    Represents the mapping between a token defined in an insurance clause and the product attributes that populate the token value at runtime. For example, a Free Look clause allows a customer to cancel a policy within a certain number of days. The number of days is a variable (or, token) that's populated using product-specific attributes.  This object is available in API version 65.0 and later.

-   **[InsuranceClause](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-insuranceclause.md)**  


    Defines the terms and conditions associated with a product. For example, an Avocation Clause excludes coverage if the insured engages in a risky hobby. This object is available in API version 65.0 and later.

-   **[InsurancePolicyProductClause](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-insurancepolicyproductclause.md)**  


    Represents all clauses associated with the products that are applicable to a specific insurance policy. The object contains one record for each clause associated with a product that is applicable to a policy.  This object is available in API version 65.0 and later.

-   **[InsuranceProductClause](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-insuranceproductclause.md)**  


    Represents a junction between a product and an insurance clause. This association defines the clauses applicable for the specific products. For example, an Excluded Driver clause applies to auto and motorcycle insurance products, but not to home insurance products.  This object is available in API version 65.0 and later.

-   **[QuoteLineItemInsProductClause](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-quotelineiteminsproductclause.md)**  


    Represents all clauses associated with the products that are applicable to a specific quote line item. For example, if auto insurance quote "ABC" includes both a Free Look clause and an Excluded Driver clause, the object will have two records, one for each clause applicable to the quote line item.  This object is available in API version 65.0 and later.


