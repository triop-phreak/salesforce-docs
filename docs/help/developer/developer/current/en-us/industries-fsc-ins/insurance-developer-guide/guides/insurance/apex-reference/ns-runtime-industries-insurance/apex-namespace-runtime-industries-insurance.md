---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 043df457f71c46d3f3918dd4000ceee360c8c825d3ca5ecb9b22b83af148852e
title: runtime_industries_insurance Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/apex-reference/ns-runtime-industries-insurance/apex-namespace-runtime-industries-insurance.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-namespace-runtime-industries-insurance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3950abd43bfe2e8682b5c93a718194a7a24040c2fd0713d68bf4f798f1acd881
products:
  - Insurance
---

# runtime_industries_insurance Namespace

The runtime_industries_insurance namespace provides Options classes to control optional input parameters for managing insurance operations, such as creating and updating insurance quotes, generating insurance clauses, and running insurance ratings. Use these classes when calling Insurance APIs from Apex to control pricing, configuration rules, qualification rules, and product catalog validation.

The `runtime_industries_insurance` namespace includes these classes.

## Usage

You can access the `runtime_industries_insurance` classes if your org has the Insurance feature. These `Options` classes are used with group insurance quoting, product configuration, and policy administration workflows.

-   **[AddEligibleInsuranceClausesOptions Class](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/addeligibleinsuranceclausesoptions/apex-class-runtime-industries-insurance-addeligibleinsuranceclausesoptions.md#addeligibleinsuranceclausesoptions-class)**  


    Contains options for adding eligible product clauses to an insurance product. Use this class when configuring which clauses, such as exclusions or coverage terms, are available for selection on an insurance product.

-   **[CreateInsuranceQuoteOptions Class](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/createinsurancequoteoptions/apex-class-runtime-industries-insurance-createinsurancequoteoptions.md#createinsurancequoteoptions-class)**  


    Contains options for creating an insurance quote. Use this class to control pricing execution, product catalog validation, configuration and qualification rules, quote persistence, and the product selling model when creating group or individual insurance quotes.

-   **[CreateInsuranceRatingOptions Class](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/createinsuranceratingoptions/apex-class-runtime-industries-insurance-createinsuranceratingoptions.md#createinsuranceratingoptions-class)**  


    Contains options for creating an insurance rating. Use this class to control pricing execution, configuration rules, and the response data, such as context JSON, product details, rating results, when running a rating operation.

-   **[GenerateInsuranceClausesOptions Class](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/generateinsuranceclausesoptions/apex-class-runtime-industries-insurance-generateinsuranceclausesoptions.md#generateinsuranceclausesoptions-class)**  


    Contains options for generating insurance clauses. Use this class to control context saving, manual clause generation, and asynchronous clause generation when generating product clauses for insurance products.

-   **[UpdateInsuranceQuoteOptions Class](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/updateinsurancequoteoptions/apex-class-runtime-industries-insurance-updateinsurancequoteoptions.md#updateinsurancequoteoptions-class)**  


    Contains options for updating an existing insurance quote. Use this class to control pricing execution, configuration and qualification rules, product catalog validation, and quote persistence when updating insurance quotes.


