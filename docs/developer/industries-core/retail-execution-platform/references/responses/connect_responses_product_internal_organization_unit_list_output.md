---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7a26cb834064e397ef9a49e38e7d0e98c5430935939096328dedd05ea1b73b3
title: Product Internal Organization Unit List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_product_internal_organization_unit_list_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_internal_organization_unit_list_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7884912337dfed007fa194d6b852c0514bf79dfb48c695420b6b81918963621c
products:
  - Consumer Goods
---
# Product Internal Organization Unit List

Output representation of the product internal organization unit records for a given internal organization unit.

## JSON Example

```
{
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "records": [
    {
      "recordId": "a0Mxx0000000001AAA",
      "productId": "01txx0000000001AAA",
      "computedFields": {
        "ProductCategory.Category": "Beverages",
        "ProductCategory.Brand": "Acme"
      }
    }
  ],
  "responseStatus": "SUCCESS",
  "responseMessage": ""
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`internalOrganizationUnitId`|String|Identifies the internal organization unit associated with the returned product records.|68.0|
|`records`|[Product Internal Organization Unit](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_product_internal_organization_unit.md)[]|Lists the product internal organization unit records returned for the specified internal organization unit.|68.0|
|`responseStatus`|String|Indicates whether the API call succeeded or failed.|68.0|
|`responseMessage`|String|Provides error details when the API call fails.|68.0|
