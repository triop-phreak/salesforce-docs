---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6812c2eb3f0d100d4e7cec0ddb943d5f3c1bd3d945e24aa5d3c005013b12e044
title: TMFTMForumTransformGetCatalogResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumTransformGetCatalogResponse.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformGetCatalogResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70ac464e26c0f84cfc4473f7afcbfc94653235523a03fcc2027538ce54a73342
products:
  - Communications
---
# TMFTMForumTransformGetCatalogResponse

This Data Mapper is used in the [TMFTMForumCatalog](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumCatalog.md) IP.

## Input JSON

```@json
{
"requestUrl": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/",
"catalogRelatedParty": [],
"catalogCategory": [
{
"attributes": {
"type": "vlocity_cmt__CatalogRelationship__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__CatalogRelationship__c/a2R5e000001M2UfEAK"
},
"vlocity_cmt__ParentCatalogId__c": "a0e5e000003boMeAAI",
"vlocity_cmt__ChildCatalogId__c": "a0e5e0000023U9uAAE",
"Id": "a2R5e000001M2UfEAK",
"vlocity_cmt__ChildCatalogId__r": {
"attributes": {
"type": "vlocity_cmt__Catalog__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e0000023U9uAAE"
},
"Name": "Cloud Semhgrvices test98734 updated",
"Id": "a0e5e0000023U9uAAE",
"vlocity_cmt__GlobalKey__c": "832cbb6c-7e9c-a2b8-98e1-dc018da2320a"
}
},
{
"attributes": {
"type": "vlocity_cmt__CatalogRelationship__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__CatalogRelationship__c/a2R5e000001M2UgEAK"
},
"vlocity_cmt__ParentCatalogId__c": "a0e5e000003boMeAAI",
"vlocity_cmt__ChildCatalogId__c": "a0e5e000003bfqlAAA",
"Id": "a2R5e000001M2UgEAK",
"vlocity_cmt__ChildCatalogId__r": {
"attributes": {
"type": "vlocity_cmt__Catalog__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003bfqlAAA"
},
"Name": "CloudStorage updated 1",
"Id": "a0e5e000003bfqlAAA",
"vlocity_cmt__GlobalKey__c": "03ed94db-2d33-af8e-f785-deddd0d6657d"
}
},
{
"attributes": {
"type": "vlocity_cmt__CatalogRelationship__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__CatalogRelationship__c/a2R5e000001M2UhEAK"
},
"vlocity_cmt__ParentCatalogId__c": "a0e5e000003boMeAAI",
"vlocity_cmt__ChildCatalogId__c": "a0e5e000003boMfAAI",
"Id": "a2R5e000001M2UhEAK",
"vlocity_cmt__ChildCatalogId__r": {
"attributes": {
"type": "vlocity_cmt__Catalog__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003boMfAAI"
},
"Name": "GS0 Category009 updated",
"Id": "a0e5e000003boMfAAI",
"vlocity_cmt__GlobalKey__c": "dba5604b-115b-ff1c-cb98-135b3073f037"
}
}
],
"catalog": {
"attributes": {
"type": "vlocity_cmt__Catalog__c",
"url": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003boMeAAI"
},
"Id": "a0e5e000003boMeAAI",
"Name": "GS0 Category996 updated",
"LastModifiedDate": "2023-01-20T04:43:01.000+0000",
"vlocity_cmt__CatalogCode__c": "GS0Category996",
"vlocity_cmt__Description__c": "A category to hold all available cloud service offers updated",
"vlocity_cmt__IsActive__c": true,
"vlocity_cmt__IsCatalogRoot__c": true,
"vlocity_cmt__StartDateTime__c": "2020-08-24T00:00:00.000+0000",
"vlocity_cmt__EndDateTime__c": "2024-03-25T00:00:00.000+0000",
"vlocity_cmt__GlobalKey__c": "432b3763-2233-65cd-8ba3-a67a035aab74"
},
"apiVersion": "v48.0"
}
```

## Output JSON

```@json
{
"@type": "Catalog",
"validFor": {
"endDateTime": "2024-03-25T00:00:00.000+0000",
"startDateTime": "2020-08-24T00:00:00.000+0000"
},
"category": [
{
"href": "a2R5e000001M2UgEAK",
"@type": "a2R5e000001M2UgEAK",
"name": "Cloud Semhgrvices test98734 updated",
"id": "832cbb6c-7e9c-a2b8-98e1-dc018da2320a",
"@referredType": "vlocity_cmt__Catalog__c"
},
{
"href": "a2R5e000001M2UgEAK",
"@type": "a2R5e000001M2UgEAK",
"name": "CloudStorage updated 1",
"id": "03ed94db-2d33-af8e-f785-deddd0d6657d",
"@referredType": "vlocity_cmt__Catalog__c"
},
{
"href": "a2R5e000001M2UgEAK",
"@type": "a2R5e000001M2UgEAK",
"name": "GS0 Category009 updated",
"id": "dba5604b-115b-ff1c-cb98-135b3073f037",
"@referredType": "vlocity_cmt__Catalog__c"
}
],
"href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/catalog/a0e5e000003boMeAAI",
"lifecycleStatus": true,
"name": "GS0 Category996 updated",
"isRoot": true,
"id": "432b3763-2233-65cd-8ba3-a67a035aab74",
"description": "A category to hold all available cloud service offers updated",
"@referredType": "vlocity_cmt__Catalog__c"
}
```
