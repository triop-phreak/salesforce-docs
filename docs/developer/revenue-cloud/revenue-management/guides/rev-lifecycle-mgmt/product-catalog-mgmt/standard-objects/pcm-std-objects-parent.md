---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c8489cbc28e40ab0c18b2c77321ccd519cac56588d7ee0befe1fc9dcff51259
title: Product Catalog Management Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/pcm-std-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/pcm-std-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6014298f13e459eb31b896efd60d984f3206a11a549732720ca81995e614f52
products:
  - Revenue Cloud
---

# Product Catalog Management Standard Objects

The Product Catalog Management data model provides objects and fields to manage products, rules, and catalogs.

-   **[AttributeCategory](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attributecategory.md)**  


    Represents a logical grouping of attributes that can be reused while defining products. Attribute Categories are used for searching and managing product attributes. For example, the "Mobile Handset Properties" category has color, storage and make model, and size attributes. This object is available in API version 60.0 and later.

-   **[AttributeCategoryAttribute](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attributecategoryattribute.md)**  


    Represents a relationship between an attribute category and the attribute definition. This object is available in API version 60.0 and later.

-   **[AttrPicklistExcludedValue](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-attrpicklistexcludedvalue.md)**  


    Represents the excluded picklist values for a product classification attribute or a product attribute definition. This object is available in API version 61.0 and later.

-   **[ProductAttributeDefinition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productattributedefinition.md)**  


    Represents the relationship between a product and its attributes. This object is available in API version 60.0 and later.

-   **[ProductCategoryDisqual](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productcategorydisqual.md)**  


    Represents disqualification rules for product categories. The rules determine when the product category doesn’t qualify to be displayed to users. This object is available in API version 60.0 and later.

-   **[ProductCategoryQualification](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productcategoryqualification.md)**  


    Represents qualification rules for product categories. The rules determine when the product category qualifies to be displayed to users. This object is available in API version 60.0 and later.

-   **[ProductClassification](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productclassification.md)**  


    Represents a template that holds a collection of dynamic attributes. Product classification is used to quickly define and create multiple products that are similar yet different. This object is available in API version 60.0 and later.

-   **[ProductClassificationAttr](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productclassificationattr.md)**  


    Represents the relationship between a product classification and its attributes. This is the default configuration for products based on the product classification. This object is available in API version 60.0 and later.

-   **[ProductComponentGrpOverride](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productcomponentgrpoverride.md)**  


    Represents override information for a Product Component Group. The cardinality of the product component group can be overridden in the context of a product bundle. This object is available in API version 60.0 and later.

-   **[ProductDisqualification](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productdisqualification.md)**  


    Represents disqualification rules for products. The rules determine when the product doesn’t qualify to be displayed to users. The rules are based on user context. This object is available in API version 60.0 and later.

-   **[ProductQualification](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productqualification.md)**  


    Represents qualification rules for products. The rules determine when the product qualifies to be displayed to users. The rules are based on user context. This object is available in API version 60.0 and later.

-   **[ProductRampSegment](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productrampsegment.md)**  


    Represents the ramp period within a ramp deal where terms, volumes, and other commitments change over time. This object is available in API version 62.0 and later.

-   **[ProductRelComponentOverride](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productrelcomponentoverride.md)**  


    Represents the cardinality overrides for product components in a bundle. This object is available in API version 60.0 and later.

-   **[ProductSpecificationRecType](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productspecificationrectype.md)**  


    Represents the relationship between industry-specific product specifications and the product record type. This object is available in API version 60.0 and later.

-   **[ProductSpecificationType](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productspecificationtype.md)**  


    Represents the type of product specification provided by the user to make the product terminology unique to an industry. A product specification type is associated with a product specification record type. This object is available in API version 60.0 and later.


**See Also**  


-   [*Object Reference for the platform*: Overview of Salesforce Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
-   [*SOAP API Developer Guide*: Introduction to SOAP API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm)

