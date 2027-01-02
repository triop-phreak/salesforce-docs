---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1375427e293c412648ca018c5e31494db22a5e67b564cfa4eb89b5d4cc7122e4
title: TMFTMForumPatchCategoryResponseTransform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumPatchCategoryResponseTransform.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumPatchCategoryResponseTransform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b73df0a45df0f6661c5d7d816c4fb215e8688bcbe5ea0047584557ba2a2d7278
products:
  - Communications
---
# TMFTMForumPatchCategoryResponseTransform

This Data Mapper is used in the [TMFTMForumPatchCategory](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumPatchCategory.md) IP.

## Input JSON

```@json
[
{
"apiVersion": "v48.0",
"parentCatalog": {
"vlocity_cmt__CatalogCode__c": "POSTPAIDADDON",
"vlocity_cmt__DefaultPriceListId__c": "a3D5e000000LZJUEA4",
"vlocity_cmt__Description__c": "Postpaid Add On Updated",
"vlocity_cmt__GlobalKey__c": "ad2afce3-2690-10f8-f765-16e0a0bb9bbd",
"vlocity_cmt__IsActive__c": true,
"vlocity_cmt__IsCatalogRoot__c": false,
"vlocity_cmt__IsDefault__c": false,
"CreatedById": "0055e000001m0OCAAY",
"CreatedDate": "2022-04-04T05:29:32.000+0000",
"Id": "a0e5e000003bKFeAAM",
"IsDeleted": false,
"LastModifiedById": "0055e000001m0OCAAY",
"LastModifiedDate": "2023-01-05T04:14:36.000+0000",
"LastReferencedDate": "2023-01-05T04:14:36.000+0000",
"LastViewedDate": "2023-01-05T04:14:36.000+0000",
"Name": "Postpaid Add On updated",
"OwnerId": "0055e000001m0OCAAY",
"SystemModstamp": "2023-01-05T04:14:36.000+0000",
"attributes": {
"type": "vlocity_cmt__Catalog__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003bKFeAAM"
}
},
"productOffering": [
{
"vlocity_cmt__GlobalKey__c": "693bb8d1-1c23-8aa8-13f2-561466651a38",
"vlocity_cmt__IsOrderable__c": true,
"Description": "Get an extra 10 GB data in the current bill cycle. Additional charges on usage will be applicable as per tariff.",
"Id": "01t5e000003gFzKAAU",
"IsActive": true,
"LastModifiedDate": "2023-01-03T06:59:54.000+0000",
"Name": "Postpaid Add On1",
"ProductCode": "B2CCmex_OFFERING_POSTPAID_10_GB",
"RecordTypeId": "0125e00000095LwAAI",
"attributes": {
"type": "Product2",
"url": "/services/data/v56.0/sobjects/Product2/01t5e000003gFzKAAU"
}
}
]
}
]
```

## Output JSON

```@json
{
"outputResponse": {
"productOffering": [
{
"name": "Postpaid Add On1",
"href": "/services/data/v56.0/sobjects/Product2/01t5e000003gFzKAAU"
}
],
"name": "Postpaid Add On updated",
"lastUpdate": "2023-01-05T04:14:36.000+0000"
}
}
```
