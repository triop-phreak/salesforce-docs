---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b51f4d613e95ce9e084fc73f8e9083791e0365eb914e567fbf84d38118c2900
title: SearchProductsFacetRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/searchproductsfacetrepresentation/apex-class-runtime-industries-cpq-searchproductsfacetrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-searchproductsfacetrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc6c7c25ddce9988377326fe9a16d12de73624447ee3736edb7840969b3d40f9
products:
  - Revenue Cloud
---

# SearchProductsFacetRepresentation Class

Represents a search facet that provides filtering and categorization options for product search results, such as categories, attributes, or other product characteristics.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[SearchProductsFacetRepresentation Properties](#searchproductsfacetrepresentation-properties)**  


    Learn more about the properties available with the SearchProductsFacetRepresentation class.


## SearchProductsFacetRepresentation Properties

Learn more about the properties available with the SearchProductsFacetRepresentation class.

The `SearchProductsFacetRepresentation` class includes these properties.

-   **[attributeType](#attributetype)**  


    Get or set the type of attribute this facet represents, such as "Picklist" or "Text".

-   **[displayName](#displayname)**  


    Get or set the display name of the search facet.

-   **[displayRank](#displayrank)**  


    Get or set the display rank that determines the order in which this facet appears in search results.

-   **[nameOrId](#nameorid)**  


    Get or set the name or identifier of the attribute or category that this facet represents.

-   **[values](#values)**  


    Get or set the list of facet values available for filtering, each representing a distinct option within this facet.


### `attributeType`

Get or set the type of attribute this facet represents, such as "Picklist" or "Text".

#### Signature

`public String attributeType {get; set;}`



#### Property Value

Type: String

### `displayName`

Get or set the display name of the search facet.

#### Signature

`public String displayName {get; set;}`



#### Property Value

Type: String

### `displayRank`

Get or set the display rank that determines the order in which this facet appears in search results.

#### Signature

`public Integer displayRank {get; set;}`



#### Property Value

Type: Integer

### `nameOrId`

Get or set the name or identifier of the attribute or category that this facet represents.

#### Signature

`public String nameOrId {get; set;}`



#### Property Value

Type: String

### `values`

Get or set the list of facet values available for filtering, each representing a distinct option within this facet.

#### Signature

`public List<runtime_industries_cpq.FacetValueRepresentation> values {get; set;}`



#### Property Value

Type: List\<runtime_industries_cpq.FacetValueRepresentation>

