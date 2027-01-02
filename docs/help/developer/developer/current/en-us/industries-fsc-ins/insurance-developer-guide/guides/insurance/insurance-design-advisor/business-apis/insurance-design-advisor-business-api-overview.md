---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73abfce8f9e9275d44130dee0c51f05e7b76552c7b7da0b6cd64f19110ca77f3
title: Insurance Design Advisor Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/insurance-design-advisor-business-api-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-design-advisor-business-api-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e709e8717672ef5898cff62a9a8ad08625036f0ddd6306df7fcde5f2d82096db
products:
  - Insurance
---

# Insurance Design Advisor Business APIs

Use the Insurance Design Advisor Connect APIs at design time to validate product model setup, attributes, pricing configurations, API requests, user permissions, and other related insurance product configurations before using the product at runtime. These APIs only validate the product setup details and don't update any data. To use these APIs, the org must have Insurance Design Advisor enabled and users must have Digital Insurance Product Administration Management permission set access.

|Required Editions|
|-----------------|
|Available in: Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

This table lists the available Insurance Design Advisor resources.

|Resource|Description|
|--------|-----------|
|[`/connect/insurance/design-advisor/api-request-validation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-api-request-validation.md) (POST)|Validate a JSON request body for the Insurance Quote or Insurance Product Rating API by checking product codes, attributes, instance keys, and required fields against the configured product model.|
|[`/connect/insurance/design-advisor/attribute-validation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-attribute-validation.md) (POST)|Validate that attribute definitions exist in the org and are active, and return resolution guidance for any attribute that can’t be validated.|
|[`/connect/insurance/design-advisor/cml-model-validation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-cml-model-validation.md) (POST)|Validate the active CML (Constraint Markup Language) model for the specified insurance products and related records, and return resolution guidance when the CML configuration is incomplete or inconsistent.|
|[`/connect/insurance/design-advisor/error-code-lookup`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-error-code-lookup.md) (POST)|Look up an insurance error code and return its description, root cause, and step-by-step resolution instructions.|
|[`/connect/insurance/design-advisor/get-rating-input`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-get-rating-input.md) (POST)|Generate a sample rating input for the specified insurance product to use as the request body in the Insurance Product Rating API after replacing sample values with real data.|
|[`/connect/insurance/design-advisor/pricing-setup-validation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-pricing-setup-validation.md) (POST)|Validate pricing configuration, including transaction type resolution, procedure plan existence and effective dates, pricing procedure versions, and the context definition.|
|[`/connect/insurance/design-advisor/product-discovery-validation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-product-discovery-validation.md) (POST)|Validate that a product is discoverable at runtime by checking price book entries, selling models, pricing procedures, and decision table configurations.|
|[`/connect/insurance/design-advisor/product-model-validation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-product-model-validation.md) (POST)|Validate the setup and configuration of insurance product models at design time, including the product hierarchy for configuration errors that could cause failures during quoting, rating, or policy issuance.|
|[`/connect/insurance/design-advisor/user-permissions-validation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/connect-resources-insurance-design-advisor-user-permissions-validation.md) (POST)|Validate whether a user has the necessary org-level and user-level permissions to perform an insurance operation, and return troubleshooting guidance when the user isn’t authorized.|

-   **[Resources](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/resources/insurance-design-advisor-business-apis-resources.md)**  


    Learn about the available Insurance Design Advisor API resources.

-   **[Requests](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/requests/insurance-design-advisor-business-apis-requests.md)**  


    Learn about the available Insurance Design Advisor API requests.

-   **[Responses](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/responses/insurance-design-advisor-business-apis-responses.md)**  


    Learn about the response bodies of Insurance Design Advisor API responses.


