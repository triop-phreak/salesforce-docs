---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2b41779be788b8a3bd23c56f6c6dfb51319e6530f53d75e4917e722274f3426
title: Salesforce Pricing Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/tooling-objects/pricing-tooling-api-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/pricing-tooling-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b6568b10c637b6f3cf14c08be3680522ff10336e84679f08ad863f95b12e52
products:
  - Revenue Cloud
---

# Salesforce Pricing Tooling API Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata.

-   **[PricingActionParameters](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingactionparameters.md)**  


    Represents a pricing action associated to a context definition and a pricing procedure. This object is available in API version 60.0 and later.

-   **[PricingProcedureOutputMap](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingprocedureoutputmap.md)**  


    Represents the mapping of the outputs of the pricing procedures to the associated lookup tables. Each record specifies the output mapping of the associated lookup table based on the pricing component type specified in the Pricing Recipe Table Mapping object. This object is available in API version 60.0 and later.

-   **[PricingRecipe](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingrecipe.md)**  


    Represents one out of various data models or sets of entities of a particular cloud that'll be consumed by the pricing data store during design and run time. This object is available in API version 60.0 and later.

-   **[PricingRecipeTableMapping](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-pricingrecipetablemapping.md)**  


    Represents the mapping of pricing components of a lookup table with the chosen pricing recipe. This object is available in API version 60.0 and later.

-   **[ProcedureOutputResolution](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-procedureoutputresolution.md)**  


    Represents the pricing resolution for an pricing element determined using strategy name and formula. This object is available in API version 63.0 and later.

-   **[ProcedurePlanCriterion](https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplancriterion.md)**  


    Represents a criterion within a procedure plan option record. This object is available in API version 62.0 and later.

-   **[ProcedurePlanDefinition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplandefinition.md)**  


    Represents the setup of a unified procedure from a list of multiple procedures that can be sequenced in any order based on business needs. Each procedure plan definition contains sections and subsections where procedures can be configured by using a lookup table or rule-based criteria. This object is available in API version 62.0 and later.

-   **[ProcedurePlanDefinitionVersion](https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplandefinitionversion.md)**  


    Represents the versions for a procedure plan definition. Multiple versions under a procedure plan definition must be active at a time, which can be resolved at run time using the rank field. This object is available in API version 62.0 and later.

-   **[ProcedurePlanOption](https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplanoption.md)**  


    Represents the selection criteria of how a procedure can be configured for a selected procedure plan section record. This object is available in API version 62.0 and later.

-   **[ProcedurePlanSection](https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplansection.md)**  


    Represents various procedure setup sections for a procedure plan definition. Each section enables the setup of a procedure of a type that can be further determined by using a rule-based criteria or it can be set based on a selected lookup table. This object is available in API version 62.0 and later.

-   **[ProcedurePlanVariable](https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplanvariable.md)**  


    Represents the setup for any adhoc user-defined variable that can be linked to a procedure plan definition record. This object is available in API version 62.0 and later.


**See Also**  


-   [*Tooling API Developer Guide*: Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)

