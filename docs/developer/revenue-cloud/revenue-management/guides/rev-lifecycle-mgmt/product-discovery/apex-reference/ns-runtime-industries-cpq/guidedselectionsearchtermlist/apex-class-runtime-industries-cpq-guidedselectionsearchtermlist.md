---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe6143e57b56d31b42996448f09448e8b92d30a837fac33d3875055871cfdcfd
title: GuidedSelectionSearchTermList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/guidedselectionsearchtermlist/apex-class-runtime-industries-cpq-guidedselectionsearchtermlist.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-guidedselectionsearchtermlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3df3aa86adbe192b5c07a9fd02eca31002f710ce6b6f2317b69ee896846193db
products:
  - Revenue Cloud
---

# GuidedSelectionSearchTermList Class

Contains a list of search terms used in guided product selection. This class is used to pass multiple search terms for filtering and searching products in Product Discovery.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[GuidedSelectionSearchTermList Constructor](#guidedselectionsearchtermlist-constructor)**  


    Learn more about the constructor that's available with the GuidedSelectionSearchTermList class.

-   **[GuidedSelectionSearchTermList Properties](#guidedselectionsearchtermlist-properties)**  


    Contains properties to include a list of search terms for guided product selection.


## GuidedSelectionSearchTermList Constructor

Learn more about the constructor that's available with the GuidedSelectionSearchTermList class.

The `GuidedSelectionSearchTermList` class includes this constructor.

-   **[GuidedSelectionSearchTermList()](#guidedselectionsearchtermlist)**  


    Default constructor to create an empty GuidedSelectionSearchTermList instance.


### `GuidedSelectionSearchTermList()`

Default constructor to create an empty GuidedSelectionSearchTermList instance.

#### Signature

`public GuidedSelectionSearchTermList()`



## GuidedSelectionSearchTermList Properties

Contains properties to include a list of search terms for guided product selection.

The `GuidedSelectionSearchTermList` class includes these properties.

-   **[searchTerms](#searchterms)**  


    Get the list of searchterm.


### `searchTerms`

Get the list of searchterm.

#### Signature

`public List<runtime_industries_cpq.GuidedSelectionSearchTerm> searchTerms {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.GuidedSelectionSearchTerm](https://developer.salesforce.com/docs/revenue/revenue-management/guidedselectionsearchterm/apex-class-runtime-industries-cpq-guidedselectionsearchterm.md#guidedselectionsearchterm-class)>

