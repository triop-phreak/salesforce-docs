---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a94722d400e5f77ded4f1d8410a14a1b6f2c1e21be6ee13d4fb4556a826fd9b6
title: Insurance Quoting Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/quote-business-api-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/quote-business-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6bc437c24b35769d73e1b0d6b381b794352c4a4b9e73c6424dafc2ce4fd92cd
products:
  - Insurance
---

# Insurance Quoting Business APIs

Create, update, configure, and delete quotes and quote line items. Use the APIs to create guided flows for your external end users.

This table lists the available Insurance Quoting resources.

| Resource                                                                                                                                          | Description                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`/connect/insurance/quotes`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-quote.md) (POST)                                                              | Generate a quote or quote-ready context in multiple ways.                                                                                                                          |
| [`/connect/insurance/product-rating`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-product-rating.md) (POST, PATCH)                                                | Rate products or update product ratings for use in Insurance quoting processes.                                                                                                    |
| [`/connect/insurance/product-rating/get-rating-input`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-rating-get-rating-details.md) (POST)         | Generate rating input details from a list of Product IDs, and use the generated rating input as the request body for the Insurance Product Rating API to evaluate product pricing. |
| [`/connect/insurance/product-surcharges/productSurchargeId`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-product-surcharge.md) (PATCH)                            | Update or fetch a product surcharge for a root product.                                                                                                                            |
| [`/connect/insurance/product-surcharges/bulk`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-product-surcharge-bulk.md) (POST)                                      | Create one or more product surcharges to associate with a root product.                                                                                                            |
| [`/connect/insurance/quotes/quoteId`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-quote-details.md) (GET, PATCH)                                                  | Update or get details for a specified quote ID.                                                                                                                                    |
| [`/connect/insurance/underwriting-rules/invoke`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-quote-details.md) (POST)                                             | Invoke underwriting rules for different object records during run time.                                                                                                            |
| [`/connect/insurance/product-clauses/add-eligible-product-clauses`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-add-eligible-product-clauses.md) (POST) | Add selected eligible product clauses to a quote or context.                                                                                                                       |
| [`/connect/insurance/product-clauses/eligible-product-clauses`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-eligible-product-clauses.md) (POST)         | Get eligible product clauses based on quoteId and contextId.                                                                                                                       |
| [`/connect/insurance/product-clauses/productClauseId`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-clause-update.md) (PATCH)                    | Update an existing product clause for a root product.                                                                                                                              |
| [`/connect/insurance/product-clauses/bulk`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-clauses-bulk-create.md) (POST)                          | Create one or multiple product clauses at once.                                                                                                                                    |
| [`/connect/insurance/product-clauses/clause-generation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-product-clauses-generate.md) (POST)                | Generate product clauses based on quote and context information.                                                                                                                   |

- **[Resources](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/quote-business-apis-resources.md)**


    Learn more about the available Insurance Quoting API resources.

- **[Requests](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/quote-business-apis-requests.md)**


    Learn more about the available Insurance Quoting requests.

- **[Responses](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/quote-business-apis-responses.md)**


    Learn more about the available response bodies of Insurance Quoting APIs.
