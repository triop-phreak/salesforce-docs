---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4672012b56b9502e38f21a2c4bc255c54b1bc58935d5f47da5ef464f0bb10860
title: AttributePickListOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/attributepicklistoutputrepresentation/apex-class-runtime-industries-cpq-attributepicklistoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-attributepicklistoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 830257029fbcebf80229d2e476b43d9a7abf9222771a5a572714ff8538ff9109
products:
  - Revenue Cloud
---

# AttributePickListOutputRepresentation Class

Stores details of an attribute picklist.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[AttributePickListOutputRepresentation Properties](#attributepicklistoutputrepresentation-properties)**  


    Contains properties to include details of an attribute picklist.


## AttributePickListOutputRepresentation Properties

Contains properties to include details of an attribute picklist.

The `AttributePickListOutputRepresentation` class includes these properties.

-   **[description](#description)**  


    Get the description of the attribute picklist.

-   **[id](#id)**  


    Get the ID of the attribute picklist.

-   **[name](#name)**  


    Get the name of the attribute picklist.

-   **[status](#status)**  


    Get the status of the attribute picklist.

-   **[values](#values)**  


    Get the values of the attribute picklist.

-   **[dataType](#datatype)**  


    Get the datatype value.


### `description`

Get the description of the attribute picklist.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `id`

Get the ID of the attribute picklist.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `name`

Get the name of the attribute picklist.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `status`

Get the status of the attribute picklist.

#### Signature

`public String status {get; set;}`



#### Property Value

Type: String

### `values`

Get the values of the attribute picklist.

#### Signature

`public List<runtime_industries_cpq.AttributePickListValueOutputRepresentation> values {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.AttributePickListValueOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/attributepicklistvalueoutputrepresentation/apex-class-runtime-industries-cpq-attributepicklistvalueoutputrepresentation.md#attributepicklistvalueoutputrepresentation-class)>

### `dataType`

Get the datatype value.

#### Signature

`public String dataType {get; set;}`



#### Property Value

Type: String

