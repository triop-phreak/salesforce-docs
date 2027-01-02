---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80aa9f3d2f5f5321bfd452ccecfaf40739e8f3e1650d361f69f87c74ceaf36ba
title: CatalogOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/catalogoutputrepresentation/apex-class-runtime-industries-cpq-catalogoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-catalogoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5f4550161f6e29b94261b787eb05c95571890a8910f117f28ad4081a2a7b1dc
products:
  - Revenue Cloud
---

# CatalogOutputRepresentation Class

Contains properties to store details of a catalog definition.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[CatalogOutputRepresentation Properties](#catalogoutputrepresentation-properties)**  


    Contains properties to include details of a catalog definition.


## CatalogOutputRepresentation Properties

Contains properties to include details of a catalog definition.

The `CatalogOutputRepresentation` class includes these properties.

-   **[catalogCode](#catalogcode)**  


    Get the unique ID associated with the catalog.

-   **[catalogType](#catalogtype)**  


    Get the category of an entry in the catalog, which is customizable. For example, catalog types, such as sellable products, services, parts, technical services, or technical resources.

-   **[customFields](#customfields)**  


    Get details of the custom fields associated with a catalog.

-   **[description](#description)**  


    Get the description of the catalog.

-   **[effectiveEndDate](#effectiveenddate)**  


    Get the date and time from when the catalog isn't available to the end users.

-   **[effectiveStartDate](#effectivestartdate)**  


    Get the date and time from when the catalog is available to the end users.

-   **[id](#id)**  


    Get the ID of the catalog.

-   **[name](#name)**  


    Get the name of the catalog.

-   **[numberOfCategories](#numberofcategories)**  


    Get the number of categories in the catalog.

-   **[status](#status)**  


    Get the status of the catalog.


### `catalogCode`

Get the unique ID associated with the catalog.

#### Signature

`public String catalogCode {get; set;}`



#### Property Value

Type: String

### `catalogType`

Get the category of an entry in the catalog, which is customizable. For example, catalog types, such as sellable products, services, parts, technical services, or technical resources.

#### Signature

`public String catalogType {get; set;}`



#### Property Value

Type: String

### `customFields`

Get details of the custom fields associated with a catalog.

#### Signature

`public List<runtime_industries_cpq.AdditionalFieldsWrapper> customFields {get; set;}`



#### Property Value

Type: List\<runtime_industries_cpq.AdditionalFieldsWrapper>

### `description`

Get the description of the catalog.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `effectiveEndDate`

Get the date and time from when the catalog isn't available to the end users.

#### Signature

`public String effectiveEndDate {get; set;}`



#### Property Value

Type: String

### `effectiveStartDate`

Get the date and time from when the catalog is available to the end users.

#### Signature

`public String effectiveStartDate {get; set;}`



#### Property Value

Type: String

### `id`

Get the ID of the catalog.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `name`

Get the name of the catalog.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `numberOfCategories`

Get the number of categories in the catalog.

#### Signature

`public Integer numberOfCategories {get; set;}`



#### Property Value

Type: Integer

### `status`

Get the status of the catalog.

#### Signature

`public String status {get; set;}`



#### Property Value

Type: String

