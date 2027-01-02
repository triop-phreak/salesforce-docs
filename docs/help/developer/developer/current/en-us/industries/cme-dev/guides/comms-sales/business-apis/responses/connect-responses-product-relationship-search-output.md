---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d41afbce401889b87ca713cde934d0408c731f6b9cbf084d5590fec0e4f4e0d
title: Product Relationship Rule Search Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-product-relationship-search-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-relationship-search-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7965b34da163ab20ee932ad3f0bb8d0989f137b3fe2011922131ced7c5d1147
products:
  - Industry Solutions
---

# Product Relationship Rule Search Response

Inspect the paginated product relationship rule results, including status metadata and returned rule records.

## JSON Example


```nolang
{
  "correlationId": "f52a3326-9831-4f4d-b805-fb4f65dce0cc",
  "count": 1,
  "productRelationshipRules": [
    {
      "id": "0prxx0000002AbcAAE",
      "name": "Primary Plan Requires Device",
      "mainProduct": {
        "id": "01txx0000000AbcAAE",
        "name": "Primary Plan",
        "productCode": "PLAN-PRIMARY"
      },
      "relatedProduct": {
        "id": "01txx0000000DefAAE",
        "name": "5G Device",
        "productCode": "DEV-5G"
      }
    }
  ],
  "status": {
    "code": "200",
    "errors": [],
    "message": "Request completed successfully."
  }
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`correlationId`|String|Client-supplied correlation ID. If omitted in the request, the service generates one.|Optional|68.0|
|`count`|Integer|Number of rule records returned in this response page.|Optional|68.0|
|`productRelationshipRules`|[Product Relationship Rule List Item Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-relationship-rule-list-item-output.md)[]|Array of matching Relies On product relationship rules for the selected scope.|Optional|68.0|
|`status`|[Product Relationship Rule Status](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-relationship-rule-status-output.md)|Status block with response code, message, and any errors.|Optional|68.0|

