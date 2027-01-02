---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00888ed19ca793759a8a361f761601b0fa736a09bf7d7f7ed65d8fb872df98c8
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/quote-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/quote-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a7c47f626988ae03f30dab291f40dba820b688767ac51dd828fa6529e644799
products:
  - Insurance
---

# Resources

Learn more about the available Insurance Quoting API resources.

-   **[Insurance Invoke Underwriting Rule (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-underwriting-rules-invoke.md)**  


    Invoke underwriting rules for different object records during run time.

-   **[Insurance Product Rating (POST, PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-product-rating.md)**  


    Rate products or update product ratings in insurance quoting processes.

-   **[Insurance Product Rating Details (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-rating-get-rating-details.md)**  


    Generate rating input details from a list of Product IDs, and use the generated rating input as the request body for the Insurance Product Rating API to evaluate product pricing.

-   **[Insurance Product Surcharge (PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-product-surcharge.md)**  


    Update or fetch a product surcharge for a root product.

-   **[Insurance Product Surcharge Bulk (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-product-surcharge-bulk.md)**  


    Create one or more product surcharges to associate with a root product.

-   **[Insurance Quote (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-quote.md)**  


    Generate a quote or quote-ready context in multiple ways. The API accepts user inputs, generates context, runs rules and pricing, prorates, and then returns a quote ID. The API can also use a context ID to run pricing and rules, update the context, and then return a quote ID. Alternatively, the API can accept user inputs, generate context, run rules and pricing, prorate, and then return only the context ID.

-   **[Insurance Quote Details (GET, PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-quote-details.md)**  


    Get or update quote details by the specified quote ID.

-   **[Insurance Eligible Product Clauses Add (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-add-eligible-product-clauses.md)**  


    Add selected eligible product clauses to a quote or context.

-   **[Insurance Eligible Product Clauses Get (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-eligible-product-clauses.md)**  


    Get eligible product clauses based on quoteId and contextId.

-   **[Insurance Product Clause (PATCH)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-clause-update.md)**  


    Update an existing product clause for a root product.

-   **[Insurance Product Clause Bulk (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-clauses-bulk-create.md)**  


    Create one or multiple product clauses at once.

-   **[Insurance Product Clause Generation (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-clauses-generate.md)**  


    Generate product clauses based on quote and context information.


