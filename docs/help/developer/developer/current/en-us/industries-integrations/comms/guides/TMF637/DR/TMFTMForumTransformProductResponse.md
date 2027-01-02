---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e35aec4e203b651fc9532739f285cb521c896733f5947d89d26a94da843579b
title: TMFTMForumTransformProductResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF637/DR/TMFTMForumTransformProductResponse.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformProductResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d83199f810302ebb124f2b809b126c14ec7b122faffb46b805bb52aeceec0d9
products:
  - Communications
---
# TMFTMForumTransformProductResponse

This Data Mapper is responsible for transforming the Vlocity Data Model to TMForum data model for ProductInventory.

## Input JSON

```@json
{
  "apiVersion": "v57.0",
  "asset": {
    "vlocity_cmt__ActivationDate__c": "2024-05-05",
    "vlocity_cmt__AssetReferenceId__c": "1b55a381-1782-56d6-a90a-2030798d6e4b",
    "vlocity_cmt__OrderProductId__c": "802Dp000000DtXdIAK",
    "vlocity_cmt__OrderProductId__r": {
      "Id": "802Dp000000DtXdIAK",
      "Order": {
        "EffectiveDate": "2019-05-03",
        "Id": "801Dp000000c8MYIAY",
        "attributes": {
          "type": "Order",
          "url": "/services/data/v57.0/sobjects/Order/801Dp000000c8MYIAY"
        }
      },
      "OrderId": "801Dp000000c8MYIAY",
      "attributes": {
        "type": "OrderItem",
        "url": "/services/data/v57.0/sobjects/OrderItem/802Dp000000DtXdIAK"
      }
    },
    "Description": "new desc",
    "Id": "02iDp000000UFmhIAG",
    "Name": "TMForum",
    "Product2": {
      "vlocity_cmt__IsOrderable__c": true,
      "vlocity_cmt__SpecificationSubType__c": "Simple",
      "Id": "01tDp000000hsXDIAY",
      "Name": "xyz",
      "attributes": {
        "type": "Product2",
        "url": "/services/data/v57.0/sobjects/Product2/01tDp000000hsXDIAY"
      }
    },
    "Product2Id": "01tDp000000hsXDIAY",
    "SerialNumber": "xyz",
    "attributes": {
      "type": "Asset",
      "url": "/services/data/v57.0/sobjects/Asset/02iDp000000UFmhIAG"
    }
  },
  "requestUrl": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/"
}
```

## Output JSON

```@json
{
  "outputResponse": {
    "startDate": "2024-05-05",
    "productSerialNumber": "xyz",
    "name": "TMForum",
    "id": "1b55a381-1782-56d6-a90a-2030798d6e4b",
    "description": "new desc",
    "productOffering": {
      "name": "xyz",
      "id": "01tDp000000hsXDIAY"
    },
    "isCustomerVisible": true,
    "isBundle": "Simple",
    "orderDate": "2019-05-03"
  }
}
```
