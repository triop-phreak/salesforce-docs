---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa6a5d680a2a61112940d9f4e680d49d7bb9b9e882d90df22538f6a3ea54ab35
title: Product Reference Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-product-ref-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-ref-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 326b68d072c43468f405d9233271a3c3db80233ee4783fda98f1fa90ca8b4c13
products:
  - Industry Solutions
---

# Product Reference Output

Identify a product by ID, name, and product code in product relationship rule responses.

## JSON Example


```nolang
{
  "id": "01txx0000000AbcAAE",
  "name": "5G Mobile Plan",
  "productCode": "MOB-5G-BASE"
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`id`|String|Product record ID.|Optional|68.0|
|`name`|String|Display name of the product.|Optional|68.0|
|`productCode`|String|Product code used to identify the product in catalogs and integrations.|Optional|68.0|

