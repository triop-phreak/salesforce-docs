---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b414dbe377144cff4e9db77a12d0be3777c3c8dc2e50b36cd45d2d16ddb7939
title: Get Products Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_get_products_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_get_products_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e17ce942980545f6f722b25cd557d54e1d71b9b102e2f5dd5200e1e8b27e1c3
products:
  - Consumer Goods
---
# Get Products Output

Output representation of the catalog of Product2 records eligible to be added to the visit's product survey.

## JSON Example

```
{
  "visitId": "a0Vxx0000000001AAA",
  "products": [
    {
      "productId": "01txx0000000002AAA",
      "category": "Snacks",
      "computedFields": {
        "Product2.Name": "Chips 200g"
      }
    }
  ],
  "totalSize": 1,
  "responseStatus": "SUCCESS"
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`visitId`|String|Stores the visit ID.|68.0|
|`products`|[Product Catalog Item Output](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_catalog_item_output.md)[]|Contains the eligible products.|68.0|
|`totalSize`|Integer|Indicates the number of products returned.|68.0|
|`responseStatus`|[Response Status](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_response_status.md)|Indicates whether the API call succeeded or failed, along with a response code and message.|68.0|
