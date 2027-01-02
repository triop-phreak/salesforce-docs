---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bef68128a2e469d2965f809c9b260c4f036fba3478fdac17e4d595e9ff81ae73
title: GuidedSelectionSearchTerm Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/guidedselectionsearchterm/apex-class-runtime-industries-cpq-guidedselectionsearchterm.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-guidedselectionsearchterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8fafc7035f1f0fed91b5d974cacd13e6c9838a74a84dc0dc063a7ac596733fe
products:
  - Revenue Cloud
---

# GuidedSelectionSearchTerm Class

Represents a search term used in guided product selection. Contains the search term text and associated tags for filtering and searching products in Product Discovery.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[GuidedSelectionSearchTerm Constructor](#guidedselectionsearchterm-constructor)**  


    Learn more about the constructors that are available with the GuidedSelectionSearchTerm class.

-   **[GuidedSelectionSearchTerm Properties](#guidedselectionsearchterm-properties)**  


    Contains properties to include search term details for guided product selection.


## GuidedSelectionSearchTerm Constructor

Learn more about the constructors that are available with the GuidedSelectionSearchTerm class.

The `GuidedSelectionSearchTerm` class includes these constructors.

-   **[GuidedSelectionSearchTerm(apexObj)](#guidedselectionsearchtermapexobj)**  


    Constructor to create a GuidedSelectionSearchTerm instance from a ConnectApi CPQGuidedSelectionSearchTermOutputRepresentation object.

-   **[GuidedSelectionSearchTerm()](#guidedselectionsearchterm)**  


    Default constructor to create an empty GuidedSelectionSearchTerm instance.


### `GuidedSelectionSearchTerm(apexObj)`

Constructor to create a GuidedSelectionSearchTerm instance from a ConnectApi CPQGuidedSelectionSearchTermOutputRepresentation object.

#### Signature

`public GuidedSelectionSearchTerm(ConnectApi.CPQGuidedSelectionSearchTermOutputRepresentation apexObj)`



#### Parameters

**_apexObj_**

Type: ConnectApi.CPQGuidedSelectionSearchTermOutputRepresentation

The ConnectApi guided selection search term representation object to convert to GuidedSelectionSearchTerm.

### `GuidedSelectionSearchTerm()`

Default constructor to create an empty GuidedSelectionSearchTerm instance.

#### Signature

`public GuidedSelectionSearchTerm()`



## GuidedSelectionSearchTerm Properties

Contains properties to include search term details for guided product selection.

The `GuidedSelectionSearchTerm` class includes these properties.

-   **[tags](#tags)**  


    Get the list of tags.

-   **[term](#term)**  


    Get the term value.


### `tags`

Get the list of tags.

#### Signature

`public List<String> tags {get; set;}`



#### Property Value

Type: List\<String>

### `term`

Get the term value.

#### Signature

`public String term {get; set;}`



#### Property Value

Type: String

