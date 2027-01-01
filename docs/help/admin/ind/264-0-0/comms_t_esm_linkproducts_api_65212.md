---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c0563ad711050505a6c95dc0a2a596cb56416b9db2ccc7523be5a2f8d84ca06
title: ESM_LinkProducts API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_esm_linkproducts_api_65212.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_esm_linkproducts_api_65212.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 696d84bf14df8c2d3a34f1dccdc985cfd80fd57f21362de153c45b812bb25270
description: Saves QLI product relationship.
products:
  - Communications
release: "264"
---
# ESM\_LinkProducts API

Saves QLI product relationship.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_LinkProducts/
```

## HTTP Method

POST

## Request

```
{
“LineItemLinkage”: {
“0QLRN0000001DyI4AU”: {
“07c087bf-a89b-98e0-8d70-a70318f7462f”: [
{
“id”: “0QLRN0000001DyD4AU”,
“assetReferenceId”: “afa9aa70-532b-84c9-7c9d-431d61134084”
}
]
}
},
“cartId”: “0Q0RN0000000q9P0AQ”
}
```

## Response

```
{
“error”: “OK”,
“errorCode”: “INVOKE-200",
“relationsDeleted”: {},
“relationsAdded”: [
{
“vlocity_rud236__RelatedQuoteLineItemId__r”: {
“Product2": {
“Id”: “01tRN000000KVzrYAG”,
“Name”: “iPhone 12",
“attributes”: {
“url”: “/services/data/v55.0/sobjects/Product2/01tRN000000KVzrYAG”,
“type”: “Product2”
}
},
“Id”: “0QLRN0000001DyD4AU”,
“Product2Id”: “01tRN000000KVzrYAG”,
“attributes”: {
“url”: “/services/data/v55.0/sobjects/QuoteLineItem/0QLRN0000001DyD4AU”,
“type”: “QuoteLineItem”
}
},
“Id”: “a3bRN0000000ClAYAU”,
“vlocity_rud236__RelatedAssetReferenceId__c”: “afa9aa70-532b-84c9-7c9d-431d61134084",
“vlocity_rud236__RelationshipType__c”: “ReliesOn”,
“vlocity_rud236__RelatedQuoteLineItemId__c”: “0QLRN0000001DyD4AU”,
“vlocity_rud236__QuoteLineItemId__c”: “0QLRN0000001DyI4AU”,
“vlocity_rud236__QuoteId__c”: “0Q0RN0000000q9P0AQ”,
“vlocity_rud236__ProductRelationshipIdentifier__c”: “07c087bf-a89b-98e0-8d70-a70318f7462f”,
“Name”: “a3bRN0000000ClA”,
“attributes”: {
“url”: “/services/data/v55.0/sobjects/vlocity_rud236__QuoteLineItemRelationship__c/a3bRN0000000ClAYAU”,
“type”: “vlocity_rud236__QuoteLineItemRelationship__c”
}
}
]
}
```