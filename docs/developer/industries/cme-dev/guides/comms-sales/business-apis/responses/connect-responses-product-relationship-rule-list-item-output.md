---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a23f18fc1c567dadd31aaa36794aad3cae5c866bdf412f4895158e0849d7a8d
title: Product Relationship Rule List Item Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-product-relationship-rule-list-item-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-relationship-rule-list-item-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 335de34b90e4d8d9ad0bd50f400f84fdc4eccab6ccdaf056bc6ebff5fd0dd24e
products:
  - Industry Solutions
---

# Product Relationship Rule List Item Output

Review each Relies On product relationship rule and its associated source and related product references.

## JSON Example


```nolang
{
  "createdBy": {
    "id": "005xx0000012AbcAAE",
    "name": "Alex Doe"
  },
  "createdDate": "2026-08-20T14:24:00.000Z",
  "effectiveEndDate": null,
  "effectiveStartDate": "2026-08-20",
  "forwardMaxCardinality": 2,
  "forwardMinCardinality": 1,
  "id": "0prxx0000002AbcAAE",
  "isActive": true,
  "lastModifiedBy": {
    "id": "005xx0000012AbcAAE",
    "name": "Alex Doe"
  },
  "lastModifiedDate": "2026-08-25T09:10:00.000Z",
  "mainProduct": {
    "id": "01txx0000000AbcAAE",
    "name": "Primary Plan",
    "productCode": "PLAN-PRIMARY"
  },
  "mainProductClassification": {
    "code": "POSTPAID",
    "id": "0ZGxx0000004AbcGAE",
    "name": "Postpaid"
  },
  "name": "Primary Plan Requires Device",
  "productRelationshipTypeId": "0ptxx0000006AbcAAE",
  "relatedProduct": {
    "id": "01txx0000000DefAAE",
    "name": "5G Device",
    "productCode": "DEV-5G"
  },
  "relatedProductClassification": {
    "code": "DEVICE",
    "id": "0ZGxx0000004DefGAE",
    "name": "Devices"
  }
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`createdBy`|[User Reference Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-user-ref-output.md)|User who created the product relationship rule.|Optional|68.0|
|`createdDate`|String|Date and time when the rule was created.|Optional|68.0|
|`effectiveEndDate`|String|Optional end date after which the rule no longer applies.|Optional|68.0|
|`effectiveStartDate`|String|Optional start date from which the rule becomes active.|Optional|68.0|
|`forwardMaxCardinality`|Integer|Maximum number of related product instances allowed for the source product.|Optional|68.0|
|`forwardMinCardinality`|Integer|Minimum number of related product instances required for the source product.|Optional|68.0|
|`id`|String|ID of the Relies On product relationship rule.|Optional|68.0|
|`isActive`|Boolean|Indicates whether the rule is currently active.|Optional|68.0|
|`lastModifiedBy`|[User Reference Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-user-ref-output.md)|User who most recently modified the rule.|Optional|68.0|
|`lastModifiedDate`|String|Date and time when the rule was last modified.|Optional|68.0|
|`mainProduct`|[Product Reference Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-ref-output.md)|Source product associated with the rule.|Optional|68.0|
|`mainProductClassification`|[Product Classification Reference Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-classification-ref-output.md)|Source product classification associated with the rule.|Optional|68.0|
|`name`|String|User-facing display name of the product relationship rule.|Optional|68.0|
|`productRelationshipTypeId`|String|ID of the product relationship type record.|Optional|68.0|
|`relatedProduct`|[Product Reference Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-ref-output.md)|Related product required by or linked to the source product.|Optional|68.0|
|`relatedProductClassification`|[Product Classification Reference Output](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-product-classification-ref-output.md)|Related product classification associated with the rule.|Optional|68.0|

