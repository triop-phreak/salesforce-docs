---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d2261b8de90bdb4e292b31f57506d71fc6d172354e12818ea533f2ec5174d40
title: Output Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/output-classes/insurance-design-advisor-apex-output-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-design-advisor-apex-output-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9243f5bb8be34aa5f35f68b3f1dbb45a94280d92d647a9da681c5f7c4d6a53c
products:
  - Insurance
---

# Output Classes

Most `ConnectApi` methods return instances of `ConnectApi` output classes.

All properties are read-only, except for instances of output classes created within test code.

All output classes are concrete unless marked abstract in this documentation.

All concrete output classes have no-argument constructors that you can invoke only from test code. See [Testing ConnectApi Code](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectAPI_TestingApex.htm).

Insurance Design Advisor includes these Apex output classes.

-   **[ConnectApi.InsAttributeValidationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-attribute-validation.md)**  


    Output representation of the per-attribute validation results. Each result reports whether the attribute definition exists and is active, and includes resolution guidance when it isn't.

-   **[ConnectApi.InsAttributeValidationResultRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-attribute-validation-result.md)**  


    Output representation of the validation result for one attribute lookup. The result includes the identifiers from the request and includes resolution guidance when the attribute definition can't be validated.

-   **[ConnectApi.InsCMLModelValidationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-cml-model-validation.md)**  


    Output representation of the per-record validation results and any top-level errors that occur when processing the request.

-   **[ConnectApi.InsCMLModelValidationResultRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-cml-model-validation-result.md)**  


    Output representation of the validation result for a single record. When the record isn’t valid, `instructions` describes the failure and recommended correction.

-   **[ConnectApi.InsGetRatingInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-get-rating-input.md)**  


    Output representation that contains the generated sample rating input payload as a JSON string, or errors if generation fails.

-   **[ConnectApi.InsLookupErrorCodeRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-lookup-error-code.md)**  


    Output representation that contains the looked-up error code description, optional cause, resolution instructions, and any request-level errors.

-   **[ConnectApi.InsPricingSetupValidationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-pricing-setup-validation.md)**  


    Output representation of the pricing setup validation result, including whether the pricing configuration is valid and any related errors.

-   **[ConnectApi.InsProductDiscoveryValidationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-product-discovery-validation.md)**  


    Output representation of the product discovery validation result, including whether the product’s discovery setup is valid and any related errors or informational messages.

-   **[ConnectApi.InsProductModelValidationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-product-model-validation.md)**  


    Output representation of the validation results for a product model and its hierarchy.

-   **[ConnectApi.InsProductHierarchyValidationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-product-hierarchy-validation.md)**  


    Output representation of the validation result for a single product in the root product hierarchy. The response includes products that failed at least one design-time check.

-   **[ConnectApi.InsRequestValidationRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-request-validation.md)**  


    Output representation that contains the overall request validation result, individual findings, and any request-level errors that prevented validation.

-   **[ConnectApi.InsRequestValidationResultRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-request-validation-result.md)**  


    Output representation of a single request validation finding. When the finding isn’t valid, `instructions` contains the issue and how to resolve it.

-   **[ConnectApi.InsValidateUserPermissionsRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-validate-user-permissions.md)**  


    Output representation that indicates whether the user has the required permissions for the requested insurance operation, and remediation guidance when they don’t.

-   **[ConnectApi.InsDesignAdvisorErrorDetailsOutputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-design-advisor-error-details-output.md)**  


    Output representation of the validation error of an attribute with the code and message.

-   **[ConnectApi.InsDesignAdvisorErrorResponseRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/output-classes/apex-connectapi-output-ins-design-advisor-error-response.md)**  


    Output representation of an error returned by an Insurance Design Advisor validation.


