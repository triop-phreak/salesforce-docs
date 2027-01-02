---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecef535eeaf7168d22182e7808413daebcddd3221d56ee4eedbea75c53931476
title: RE_PromotionTransfer Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/re-promotion-transfer-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/re-promotion-transfer-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d746c2ab1a41e1b28a92ba9608ab4aba985be5481c81a3883208f4b281c0776
products:
  - Consumer Goods
---

# RE_PromotionTransfer Class

The `RE_PromotionTransfer` Apex class provides programmatic access to the `RE_PromotionTransfer` sObject and its related sObjects.

## Namespace


```nolang
cgcloud
```

## Example Implementation


```nolang
cgcloud.RE_PromotionTransfer promotionTransfer;
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`global Boolean isNew()`|Indicates whether the `promotionTransfer` record is new (`true`) or not (`false`).|60.0|
|`global Boolean isDeleted()`|Indicates whether the `promotionTransfer` record is deleted (`true`) or not (`false`).|60.0|
|`global RE_PromotionTransfer.Record getPromotion()`|Returns the main `promotionTransfer` record.|60.0|
|`global RE_PromotionTransfer(cgcloud__Promotion__c promotionSObject)`|Constructor that loads all the related data of the given `promotionTransfer` record ID.|60.0|
|`global SObject getRecord()`|Returns the full `cgcloud__Promotion__c` sObject. <br/>To get the missing ID of the sObject, use the `getId()` method of the record wrapper.|60.0|
|`global void setIsDeleted(Boolean value)`|Sets the `isDeleted` flag for the `promotionTransfer` record.|60.0|

