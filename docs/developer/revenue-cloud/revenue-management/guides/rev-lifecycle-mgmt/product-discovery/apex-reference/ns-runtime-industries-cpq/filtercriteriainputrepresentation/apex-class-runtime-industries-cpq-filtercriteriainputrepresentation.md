---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e071f7dc453a9aeb2c6e2f8b06329808413a022503e2d55a33fc55e9bf6fdd81
title: FilterCriteriaInputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/filtercriteriainputrepresentation/apex-class-runtime-industries-cpq-filtercriteriainputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-filtercriteriainputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a304f666c5e125096443c63349bbde3ca3b0c1dc51c5761901defe5f3bbdbb62
products:
  - Revenue Cloud
---

# FilterCriteriaInputRepresentation Class

Contains properties to store criteria details to filter records based on supported properties.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[FilterCriteriaInputRepresentation Properties](#filtercriteriainputrepresentation-properties)**  


    Learn more about the properties available with the FilterCriteriaInputRepresentation class.


## FilterCriteriaInputRepresentation Properties

Learn more about the properties available with the FilterCriteriaInputRepresentation class.

The `FilterCriteriaInputRepresentation` class includes these properties.

-   **[attributeType](#attributetype)**  


    Get details of the search attribute type of the facet for a faceted search.

-   **[operator](#operator)**  


    Get the operator that's used for the filter criteria.

-   **[property](#property)**  


    Get the property name to use in the filter, which must be the same as the object field. The supported property is name.

-   **[value](#value)**  


    Get the value for the filter criteria.


### `attributeType`

Get details of the search attribute type of the facet for a faceted search.

#### Signature

`public String attributeType {get; set;}`



#### Property Value

Type: String

#### Usage

Valid values are:

-   `ProductStandard`
-   `ProductCustom`
-   `ProductDynamicAttribute`
-   `ProductAttributeStandard`
-   `ProductAttributeCustom`

### `operator`

Get the operator that's used for the filter criteria.

#### Signature

`public String operator {get; set;}`



#### Property Value

Type: String

#### Usage

The supported operators are:

-   `eq`
-   `in`
-   `contains`
-   `gt`—Specifies a greater than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `lt`—Specifies a less than criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `gte`—Specifies a greater than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.
-   `lte`—Specifies a less than or equal to criteria. Available from API version 63.0 and later for Number, Date, and Datetime data types only.

### `property`

Get the property name to use in the filter, which must be the same as the object field. The supported property is name.

#### Signature

`public String property {get; set;}`



#### Property Value

Type: String

### `value`

Get the value for the filter criteria.

#### Signature

`public String value {get; set;}`



#### Property Value

Type: String

