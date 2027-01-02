---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4b98d16d9c071841b32ec71d06621b47d99148dade58a20c5ed73d09e36e53f
title: BulkProductDetailsInputBodyList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/bulkproductdetailsinputbodylist/apex-class-runtime-industries-cpq-bulkproductdetailsinputbodylist.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-bulkproductdetailsinputbodylist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a5b007999e17e153a5294bf31a7f88308bcad738983887dcc5ab927165ea5bc
products:
  - Revenue Cloud
---

# BulkProductDetailsInputBodyList Class

Contains details of the request to retrieve a list of products.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[BulkProductDetailsInputBodyList Properties](#bulkproductdetailsinputbodylist-properties)**  


    Contains properties to retrieve details of a list of products.


## BulkProductDetailsInputBodyList Properties

Contains properties to retrieve details of a list of products.

The `BulkProductDetailsInputBodyList` class includes these properties.

-   **[productData](#productdata)**  


    Set the list of maps that contain product IDs and product selling model IDs.


### `productData`

Set the list of maps that contain product IDs and product selling model IDs.

#### Signature

`public List<runtime_industries_cpq.BulkProductDetailsInputBody> productData {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.BulkProductDetailsInputBody](https://developer.salesforce.com/docs/revenue/revenue-management/bulkproductdetailsinputbody/apex-class-runtime-industries-cpq-bulkproductdetailsinputbody.md#bulkproductdetailsinputbody-class)>

