---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a219794ed9b2545edc2479cd9b45247aabe3491cc7515c9f626110414a3b8c7
title: RelatedObjectFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/relatedobjectfilter/apex-class-runtime-industries-cpq-relatedobjectfilter.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-relatedobjectfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57d0134875c2b7da91443b5a35d3e80b25b0474d37d3cbf74feb87726675c7da
products:
  - Revenue Cloud
---

# RelatedObjectFilter Class

Represents a filter for related objects used in product search and discovery, allowing you to filter products based on related object criteria.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[RelatedObjectFilter Properties](#relatedobjectfilter-properties)**  


    Learn more about the properties available with the RelatedObjectFilter class.


## RelatedObjectFilter Properties

Learn more about the properties available with the RelatedObjectFilter class.

The `RelatedObjectFilter` class includes these properties.

-   **[criteria](#criteria)**  


    Get or set the list of filter criteria to apply to the related object.

-   **[objectName](#objectname)**  


    Get or set the name of the related object to filter by, such as "Account" or "Opportunity".


### `criteria`

Get or set the list of filter criteria to apply to the related object.

#### Signature

`public List<runtime_industries_cpq.FilterCriteriaInputRepresentation> criteria {get; set;}`



#### Property Value

Type: List\<runtime_industries_cpq.FilterCriteriaInputRepresentation>

### `objectName`

Get or set the name of the related object to filter by, such as "Account" or "Opportunity".

#### Signature

`public String objectName {get; set;}`



#### Property Value

Type: String

