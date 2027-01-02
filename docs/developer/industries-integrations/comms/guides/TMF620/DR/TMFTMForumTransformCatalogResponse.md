---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6a3e305eb57bf525bfe17f76e24e4b5594e2cdc492d44ef930552c87bfa64d7
title: TMFTMForumTransformCatalogResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumTransformCatalogResponse.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformCatalogResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 829aba1c2e37559e7844b4c8ef8856da618dc86414b78f8d7b0fcf51faa4dbec
products:
  - Communications
---
# TMFTMForumTransformCatalogResponse

This Data Mapper is used in these IPs

- [TMFTMForumCreateCatalog](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumCreateCatalog.md)

## Input JSON

```
{
  "vlocity_cmt__CatalogCode__c": "CloudServicesretest",
  "vlocity_cmt__Description__c": "A category to hold all available cloud service offers",
  "vlocity_cmt__EndDateTime__c": "2024-03-25T00:00:00.000+0000",
  "vlocity_cmt__GlobalKey__c": "86cf7ccf-34d1-a19d-d6fd-eb67d6b5a1ad",
  "vlocity_cmt__IsActive__c": true,
  "vlocity_cmt__IsCatalogRoot__c": false,
  "vlocity_cmt__StartDateTime__c": "2020-08-24T00:00:00.000+0000",
  "vlocity_cmt__VendorAccount__c": "0015e00000qxgtpAAA",
  "Id": "a0e5e000003bjYdAAI",
  "LastModifiedDate": "2022-06-27T14:58:03.000+0000",
  "Name": "Cloud Services retest",
  "attributes": {
  "type": "vlocity_cmt__Catalog__c",
  "url": "/services/data/v55.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003bjYdAAI"
},
  "catalogId": "a0e5e000003bjYdAAI",
  "category": [
  {
  "vlocity_cmt__ChildCatalogId__c": "a0e5e000003bgPNAAY",
  "vlocity_cmt__ChildCatalogId__r": {
  "vlocity_cmt__GlobalKey__c": "15701fbd-a017-9fed-eebb-44890bc4e86c",
  "Id": "a0e5e000003bgPNAAY",
  "Name": "Software as a Service",
  "attributes": {
  "type": "vlocity_cmt__Catalog__c",
  "url": "/services/data/v55.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003bgPNAAY"
}
},
  "Id": "a2R5e000000JxXpEAK",
  "attributes": {
  "type": "vlocity_cmt__CatalogRelationship__c",
  "url": "/services/data/v55.0/sobjects/vlocity_cmt__CatalogRelationship__c/a2R5e000000JxXpEAK"
}
},
{
  "vlocity_cmt__ChildCatalogId__c": "a0e5e000003bfqlAAA",
  "vlocity_cmt__ChildCatalogId__r": {
  "vlocity_cmt__GlobalKey__c": "03ed94db-2d33-af8e-f785-deddd0d6657d",
  "Id": "a0e5e000003bfqlAAA",
  "Name": "Cloud Storage",
  "attributes": {
  "type": "vlocity_cmt__Catalog__c",
  "url": "/services/data/v55.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003bfqlAAA"
}
},
  "Id": "a2R5e000000JxXqEAK",
  "attributes": {
  "type": "vlocity_cmt__CatalogRelationship__c",
  "url": "/services/data/v55.0/sobjects/vlocity_cmt__CatalogRelationship__c/a2R5e000000JxXqEAK"
}
}
],
  "epcResponse": {
  "errorCode": "201",
  "failureReason": "Created",
  "overallResult": "success"
},
  "error": "OK",
  "errorCode": "INVOKE-200",
  "relatedParty": [
{
  "AccountNumber": "123",
  "Id": "0015e00000qxgtpAAA",
  "Name": "demo user15",
  "RecordType": {
  "Id": "0125e00000097EFAAY",
  "Name": "Consumer",
  "attributes": {
  "type": "RecordType",
  "url": "/services/data/v55.0/sobjects/RecordType/0125e00000097EFAAY"
}
},
  "RecordTypeId": "0125e00000097EFAAY",
  "attributes": {
  "type": "Account",
  "url": "/services/data/v55.0/sobjects/Account/0015e00000qxgtpAAA"
}
}
],
  "result": {
  "id": "a0e5e000003bjYdAAI"
},
  "success": true
}
```

## Output JSON

```
{
  "validFor": {
  "startDateTime": "2020-08-24T00:00:00.000+0000",
  "endDateTime": "2024-03-25T00:00:00.000+0000"
},
"relatedParty": [
{
  "name": "demo user15",
  "id": "123",
  "role": "Consumer",
  "@referredType": "RecordType"
}
],
"category": [
{
  "name": "Software as a Service",
  "id": "15701fbd-a017-9fed-eebb-44890bc4e86c",
  "@referredType": "vlocity_cmt__Catalog__c"
},
{
  "name": "Cloud Storage",
  "id": "03ed94db-2d33-af8e-f785-deddd0d6657d",
  "@referredType": "vlocity_cmt__Catalog__c"
}
],
  "name": "Cloud Services retest",
  "lifecycleStatus": true,
  "isRoot": false,
  "id": "86cf7ccf-34d1-a19d-d6fd-eb67d6b5a1ad",
  "description": "A category to hold all available cloud service offers",
  "statusCode": "201",
  "@referredType": "vlocity_cmt__Catalog__c"
}
```
