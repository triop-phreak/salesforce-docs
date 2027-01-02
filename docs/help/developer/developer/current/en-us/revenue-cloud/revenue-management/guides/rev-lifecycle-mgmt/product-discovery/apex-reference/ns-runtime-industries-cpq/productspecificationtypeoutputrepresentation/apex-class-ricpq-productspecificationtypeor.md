---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 665ccb48621a7bdb42e0a439a7685269aa7f40297375cd7ee3872623e2406d93
title: ProductSpecificationTypeOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/productspecificationtypeoutputrepresentation/apex-class-ricpq-productspecificationtypeor.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-ricpq-productspecificationtypeor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bec0b39a71bbf4c6abf1227c216573f9247ead2ff2f08729dc182935ff7c951b
products:
  - Revenue Cloud
---

# ProductSpecificationTypeOutputRepresentation Class

Represents a product specification type that defines the structure and attributes available for configuring a product.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[ProductSpecificationTypeOutputRepresentation Properties](#productspecificationtypeoutputrepresentation-properties)**  


    Learn more about the properties available with the ProductSpecificationTypeOutputRepresentation class.


## ProductSpecificationTypeOutputRepresentation Properties

Learn more about the properties available with the ProductSpecificationTypeOutputRepresentation class.

The `ProductSpecificationTypeOutputRepresentation` class includes these properties.

-   **[name](#name)**  


    Get or set the name of the product specification type.

-   **[productSpecificationRecordType](#productspecificationrecordtype)**  


    Get or set the product specification record type associated with this specification type.


### `name`

Get or set the name of the product specification type.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `productSpecificationRecordType`

Get or set the product specification record type associated with this specification type.

#### Signature

`public runtime_industries_cpq.ProductSpecificationRecordTypeOutputRepresentation productSpecificationRecordType {get; set;}`



#### Property Value

Type: runtime_industries_cpq.ProductSpecificationRecordTypeOutputRepresentation

