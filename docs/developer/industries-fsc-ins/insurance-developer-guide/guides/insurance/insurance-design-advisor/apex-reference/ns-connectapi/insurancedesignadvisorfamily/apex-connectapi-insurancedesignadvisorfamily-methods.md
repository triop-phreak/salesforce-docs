---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 848e7edf42b454bba99120d539724c360aa06b334725bf76f6f318cf9751d3d5
title: InsuranceDesignAdvisorFamily Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancedesignadvisorfamily-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9650f77a59569adeb9774efa6af6eb299df32d518ea0c002de03dd1722244ed
products:
  - Insurance
---

# InsuranceDesignAdvisorFamily Methods

These methods are for `InsuranceDesignAdvisorFamily`. All methods are static.

-   **[getRatingInput(insGetRatingInputInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-getratinginput-1.md)**  


    Generate a sample rating input for the specified insurance product, and use the generated rating input as the request body in the Insurance Product Rating API after replacing sample values with real data.

-   **[lookupErrorCode(insLookupErrorCodeInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-lookuperrorcode-1.md)**  


    Look up an insurance error code to retrieve its human-readable description, root cause, and step-by-step resolution instructions when a product model validation error is encountered during setup.

-   **[validateApiRequest(insRequestValidationInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validateapirequest-1.md)**  


    Validate a JSON request body for the Insurance Quote or Insurance Product Rating API by checking product codes, attributes, instance keys, and required fields against the configured product model.

-   **[validateAttributes(insAttributeValidationInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validateattributes-1.md)**  


    Validate that the specified attribute definitions exist in the org and are active. This method returns a per-attribute validation status with resolution guidance for any attribute that can't be validated.

-   **[validateCMLModel(insCMLModelValidationInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validatecmlmodel-1.md)**  


    Validate the active CML (Constraint Markup Language) model for the specified insurance products and related records. Returns validation status for each specified record along with resolution guidance when the CML configuration is incomplete or inconsistent.

-   **[validatePricingSetup(insPricingSetupValidationInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validatepricingsetup-1.md)**  


    Validate pricing configuration, including transaction type resolution, procedure plan existence and effective dates, pricing procedure versions, and the context definition.

-   **[validateProductDiscovery(insProductDiscoveryValidationInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validateproductdiscovery-1.md)**  


    Validate that a product is discoverable at runtime by checking price book entries, selling models, pricing procedures, and decision table configurations.

-   **[validateProductModel(insProductModelValidationInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validateproductmodel-1.md)**  


    Validate the setup and configuration of insurance product models at design time. Provide a root product ID to check the entire product hierarchy for configuration errors that could cause failures during quoting, rating, or policy issuance.

-   **[validateUserPermissions(insValidateUserPermissionsInputRepresentation)](https://developer.salesforce.com/docs/industries/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validateuserpermissions-1.md)**  


    Validate whether a user has the necessary org-level and user-level permissions to perform an insurance operation, such as creating a quote or policy, and return troubleshooting guidance when the user isn’t authorized.


