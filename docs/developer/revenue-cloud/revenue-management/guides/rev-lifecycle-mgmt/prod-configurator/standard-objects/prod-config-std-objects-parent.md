---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 626cf313ea0046cd13ee00a8fb4f94d7fe8eb15b2036a1115e2afa6e9e4a1067
title: Product Configurator Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/standard-objects/prod-config-std-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/prod-config-std-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52e10b85c538c886b8455b4f698199e11157697bac6d0ead944713caf5a818d5
products:
  - Revenue Cloud
---

# Product Configurator Standard Objects

The Product Configurator data model provides objects and fields to manage the product configurator flow.

These objects are documented in the [Salesforce Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

-   [ExpressionSetConstraintObj](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_expressionsetconstraintobj.htm)

-   **[ProductConfigurationFlow](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productconfigurationflow.md)**  


    Specifies the many-to-many relationship between Product Classification, Product, and Flow Definition objects. The flow definition is used to configure standalone and bundled products of a specific product classification along with the product attributes, quantities, and product selling models. This object is available in API version 60.0 and later.

-   **[ProductConfigFlowAssignment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productconfigflowassignment.md)**  


    A junction object that represents the many-to-many relationship between Product Configuration Flow, Product, and Product Classification. This object is available in API version 60.0 and later.

-   **[ProductConfigurationRule](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productconfigurationrule.md)**  


    Represents the validation, inclusion, and exclusion rules for products in the context of the selling process. The selling process can be quoting, configuration, or ordering. This object is available in API version 61.0 and later.


**See Also**  


-   [*Object Reference for the platform*: Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
-   [*SOAP API Developer Guide*: Introduction to SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

