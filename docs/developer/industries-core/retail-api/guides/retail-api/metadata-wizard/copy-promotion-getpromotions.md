---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 055deed56780b5b355996a95f63ea682c9111d7f3a051adfd7c99cfd71964eae
title: getPromotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/copy-promotion-getpromotions.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-getpromotions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bf0b52cb0f6b117abb3c9bf19898089061c1be67daa90abbc5a8e0305a637bf
products:
  - Consumer Goods
---

# getPromotion

This method returns the requested fields for the given promotion ID.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|
|fields|List\<String>|YES|List of fields for which the details are required.|

## Input Sample


```nolang
"source": {
        "class": "CopyPromotionWizardCallable",
        "method": "getPromotion",
        "cache": false,
        "params": {
          "promotionId": "{! _input_.promotionId }",
          "fields": [
            "Id",
            "cgcloud__Slogan__c",
            "cgcloud__Placement_Date_From__c",
            "cgcloud__Anchor_Account__c",
            "cgcloud__Anchor_Account_Set__c",
            "cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c"
          ]
        }
      }
```

## Response Sample


```nolang
{
    "Id": : "a2a2X000004L7wPQAS",
    "cgcloud__Slogan__c": "TEST PROMOTION",
    "cgcloud__Placement_Date_From__c": "2024-01-01",
    "cgcloud__Anchor_Account__c": "0012X000023GAClQAO",
    "cgcloud__Anchor_Account_Set__c": null,
    "cgcloud__Promotion_Template__r.cgcloud__Anchor_Type__c": "Customer"
}
```

## Response Properties

A single object with the requested properties.

