---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8a02cd568d7f126e86471b67517f2a15d5de47f34f299d60b22d0cbb7f06ee0
title: Input Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/insurance-design-advisor-apex-input-classes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-design-advisor-apex-input-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73b9dbdc3f17fde28e7f9053e0282ad90d0e440c59a846fa490f64137045f0d6
products:
  - Insurance
---

# Input Classes

Some `ConnectApi` methods take arguments that are instances of `ConnectApi` input classes.

Input classes are concrete unless marked abstract in this documentation. Concrete input classes have public constructors that have no parameters.

Some methods have parameters that are typed with an abstract class. You must pass in an instance of a concrete child class for these parameters.

Most input class properties can be set. Read-only properties are noted in this documentation.

Insurance Design Advisor includes these Apex input classes.

-   **[ConnectApi.InsAttributeInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-attribute.md)**  


    Input representation of one attribute definition to validate. Provide at least one of attribute ID, attribute code, or developer name.

-   **[ConnectApi.InsAttributeValidationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-attribute-validation.md)**  


    Input representation of the attribute definitions to validate. Each lookup identifies one attribute definition by ID, code, or developer name.

-   **[ConnectApi.InsCMLModelValidationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-cml-model-validation.md)**  


    Input representation of the insurance products and related records to validate against the active CML model.

-   **[ConnectApi.InsGetRatingInputInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-get-rating-input.md)**  


    Input representation that specifies the product for which to generate a sample rating input payload.

-   **[ConnectApi.InsLookupErrorCodeInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-lookup-error-code.md)**  


    Input representation that specifies the insurance error code to look up.

-   **[ConnectApi.InsPricingSetupValidationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-pricing-setup-validation.md)**  


    Input representation of the quote, transaction type, and products to validate for pricing setup configuration.

-   **[ConnectApi.InsProductDiscoveryValidationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-product-discovery-validation.md)**  


    Input representation of the product to validate for discovery setup. Identify the product by ID, product code, or developer name.

-   **[ConnectApi.InsProductModelValidationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-product-model-validation.md)**  


    Input representation of the details to validate an insurance product model.

-   **[ConnectApi.InsRequestValidationInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-request-validation.md)**  


    Input representation that specifies the insurance Connect API path and serialized JSON request body to validate against the product model.

-   **[ConnectApi.InsValidateUserPermissionsInputRepresentation](https://developer.salesforce.com/docs/industries/ns-connectapi/input-classes/apex-connectapi-input-ins-validate-user-permissions.md)**  


    Input representation that specifies the insurance operation and optional user ID for a permissions check.


