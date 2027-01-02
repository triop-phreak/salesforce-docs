---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cdc0b9c516656630cd093f4c9826edfe3d99242c0380bebe059fd373e5b6095
title: ESM_LinkProducts API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-esm-linkproducts-api-65212.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-linkproducts-api-65212.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c4bc428b711ff308b984d6ed2ffbb00407a701648588baa2ec18fdade0cae66
products:
  - Industry Solutions
---

# ESM_LinkProducts API

Saves QLI product relationship.

## URI


```nolang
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

