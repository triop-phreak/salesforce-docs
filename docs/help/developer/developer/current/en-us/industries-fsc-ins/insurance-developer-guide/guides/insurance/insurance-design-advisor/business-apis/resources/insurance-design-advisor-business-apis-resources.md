---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdc0fb3316acaa9c424875462632d4c83d0d7b852551914bb47844aa60750794
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/resources/insurance-design-advisor-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-design-advisor-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7670104febcb022cf368cbfcfef2196b9c1d3e43c62d5c852089a9e649541a2e
products:
  - Insurance
---

# Resources

Learn about the available Insurance Design Advisor API resources.

-   **[Validate API Request (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-api-request-validation.md)**  


    Validate a JSON request body for the Insurance Quote or Insurance Product Rating API by checking product codes, attributes, instance keys, and required fields against the configured product model.

-   **[Validate Attribute Definitions (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-attribute-validation.md)**  


    Validate that attribute definitions exist in the org and are active, and return resolution guidance for any attribute that can’t be validated.

-   **[Validate CML Model (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-cml-model-validation.md)**  


    Validate the active CML (Constraint Markup Language) model for the specified insurance products and related records. Returns validation status for each specified record along with resolution guidance when the CML configuration is incomplete or inconsistent.

-   **[Lookup Error Code (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-error-code-lookup.md)**  


    Look up an insurance error code to retrieve its human-readable description, root cause, and step-by-step resolution instructions. Use this resource when a product model validation error is encountered during setup and you need contextual troubleshooting guidance.

-   **[Get Rating Input (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-get-rating-input.md)**  


    Generate a sample rating input for the specified insurance product, and use the generated rating input as the request body in the Insurance Product Rating API (`/connect/insurance/product-rating`) after replacing sample values with real data.

-   **[Validate Pricing Setup (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-pricing-setup-validation.md)**  


    Validate pricing configuration, including transaction type resolution, procedure plan existence and effective dates, pricing procedure versions, and the context definition.

-   **[Validate Product Discovery (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-product-discovery-validation.md)**  


    Validate that a product is discoverable at runtime by checking price book entries, selling models, pricing procedures, and decision table configurations.

-   **[Validate Product Model (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-product-model-validation.md)**  


    Validate the setup and configuration of insurance product models at design time. Provide a root product ID to check the entire product hierarchy for configuration errors that could cause failures during quoting, rating, or policy issuance.

-   **[Validate User Permissions (POST)](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-design-advisor-user-permissions-validation.md)**  


    Validate whether a user has the necessary org-level and user-level permissions to perform an insurance operation, such as creating a quote or policy. If the user isn’t authorized to perform the specified action, the API returns the validation status along with troubleshooting guidance.


