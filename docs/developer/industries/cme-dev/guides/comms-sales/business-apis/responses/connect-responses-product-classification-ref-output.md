---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24f91afd21df979ea1a46a4efde9c6b737e6e012578dcef94ec15e196f1b10c6
title: Product Classification Reference Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-product-classification-ref-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-classification-ref-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70734aa5682f1305fed522cb68bf0c920a39aebdd657843e5761bf8dfa434dd5
products:
  - Industry Solutions
---

# Product Classification Reference Output

Identify a product classification by code, ID, and name in product relationship rule responses.

## JSON Example


```nolang
{
  "code": "POSTPAID_MOBILE",
  "id": "0ZGxx0000004AbcGAE",
  "name": "Postpaid Mobile Plans"
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`code`|String|Product classification code.|Optional|68.0|
|`id`|String|Product classification record ID.|Optional|68.0|
|`name`|String|Display name of the product classification.|Optional|68.0|

