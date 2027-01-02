---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d5906d310df1f209507dfae0932d9bb5b9169091f90734ffc20f67a70b4d310
title: BulkProductDetailsInputBody Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/bulkproductdetailsinputbody/apex-class-runtime-industries-cpq-bulkproductdetailsinputbody.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-bulkproductdetailsinputbody.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2265e8242eff14adda00cb725f1af3a7bd46e63ed2efa67c3c593c890f1c4080
products:
  - Revenue Cloud
---

# BulkProductDetailsInputBody Class

Contains the details of the request to retrieve product details by using product ID and product selling model ID.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[BulkProductDetailsInputBody Properties](#bulkproductdetailsinputbody-properties)**  


    Contains properties to retrieve details of products.


## BulkProductDetailsInputBody Properties

Contains properties to retrieve details of products.

The `BulkProductDetailsInputBody` class includes these properties.

-   **[productId](#productid)**  


    Set the ID of the product to return the details for.

-   **[productSellingModelId](#productsellingmodelid)**  


    Set the ID of the product selling model to return the details for.


### `productId`

Set the ID of the product to return the details for.

#### Signature

`public String productId {get; set;}`



#### Property Value

Type: String

### `productSellingModelId`

Set the ID of the product selling model to return the details for.

#### Signature

`public String productSellingModelId {get; set;}`



#### Property Value

Type: String

