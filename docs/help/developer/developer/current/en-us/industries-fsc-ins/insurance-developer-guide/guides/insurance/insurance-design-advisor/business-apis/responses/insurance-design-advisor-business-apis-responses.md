---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3d273224829153984a2d815d3ed2617515b779e37af5ad92f703dfc58e7c84f
title: Responses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/insurance-design-advisor-business-apis-responses.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-design-advisor-business-apis-responses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98c0fde0820cf315121e4df813b265c9a4de675fbe9c2d3e947159501103a2ba
products:
  - Insurance
---

# Responses

Learn about the response bodies of Insurance Design Advisor API responses.

-   **[Insurance Attribute Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-attribute-validation.md)**  


    Output representation of the per-attribute validation results. Each result reports whether the attribute definition exists and is active, and includes resolution guidance when it isn’t.

-   **[Insurance Attribute Validation Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-attribute-validation-result.md)**  


    Output representation of the validation result for one attribute lookup. The result echoes the identifiers from the request and includes resolution guidance when the attribute definition can’t be validated.

-   **[Insurance CML Model Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-cml-model-validation.md)**  


    Output representation of the per-record validation results and any top-level errors that occur when processing the request.

-   **[Insurance CML Model Validation Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-cml-model-validation-result.md)**  


    Output representation of the validation result for a single record. When the record isn’t valid, the `instructions` paramter describes the failure and recommended correction.

-   **[Insurance Get Rating Input Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-get-rating-input.md)**  


    Output representation that contains the generated sample rating input payload as a JSON string, or errors if generation fails.

-   **[Insurance Lookup Error Code Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-lookup-error-code.md)**  


    Response representation that contains the looked-up error code description, optional cause, resolution instructions, and any request-level errors.

-   **[Insurance Pricing Setup Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-pricing-setup-validation.md)**  


    Output representation of the pricing setup validation result, including whether the pricing configuration is valid and any related errors.

-   **[Insurance Product Discovery Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-product-discovery-validation.md)**  


    Output representation of the product discovery validation result, including whether the product’s discovery setup is valid and any related errors or informational messages.

-   **[Insurance Product Model Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-product-model-validation.md)**  


    Output representation of the validation results for a product model and its hierarchy.

-   **[Insurance Product Hierarchy Validation Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-product-hierarchy-validation.md)**  


    Output representation of the validation result for a single product in the root product hierarchy. The response includes products that failed at least one design-time check.

-   **[Insurance Request Validation Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-request-validation.md)**  


    Response representation that contains the overall request validation result, individual findings, and any request-level errors that prevented validation.

-   **[Insurance Request Validation Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-request-validation-result.md)**  


    Response representation of a single request validation finding. When the finding isn’t valid, `instructions` describes the issue and how to resolve it.

-   **[Insurance Validate User Permissions Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-validate-user-permissions.md)**  


    Output representation that indicates whether the user has the required permissions for the requested insurance operation, and remediation guidance when they don’t.

-   **[Insurance Design Advisor Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-details-output.md)**  


    Output representation of one validation diagnostic, including the error code and message.

-   **[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)**  


    Output representation of a top-level error returned before per-attribute validation runs.


