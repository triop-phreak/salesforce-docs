---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e859c7f775e95271856cf19962c395b5bff7e2e7ae09fc168e5f4d14beb04d1
title: FilterInputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/filterinputrepresentation/apex-class-runtime-industries-cpq-filterinputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-filterinputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed612d63e674603a1dc1b4df7b758a2c2a57ba6acd1e7b4482f87a6e889395c5
products:
  - Revenue Cloud
---

# FilterInputRepresentation Class

Contains the filter property to filters records based on supported criteria.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[FilterInputRepresentation Properties](#filterinputrepresentation-properties)**  


    Learn more about the available properties with the FilterInputRepresentation class.


## FilterInputRepresentation Properties

Learn more about the available properties with the FilterInputRepresentation class.

The `FilterInputRepresentation` class includes these properties.

-   **[filter](#filter)**  


    Filters records based on supported criteria. The supported property is name.


### `filter`

Filters records based on supported criteria. The supported property is name.

#### Signature

`public runtime_industries_cpq.Filter filter {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.Filter](https://developer.salesforce.com/docs/revenue/revenue-management/filter/apex-class-runtime-industries-cpq-filter.md#filter-class)

#### Usage

The supported operators are:

-   `eq`
-   `in`
-   `contains`—This value isn't applicable if the **Use Indexed Data For Product Listing and Search** toggle from the Product Discovery Settings page from Setup is enabled.

If multiple criteria are specified, then the resultant criteria are combined by using the `and` operator.

