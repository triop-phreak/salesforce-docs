---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f933b3f8c450a56b4427cde52d4a8699a149fa66a410f1cd73f62b4306778af6
title: TMFTMForumTransformCatalogRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumTransformCatalogRequest.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformCatalogRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1f1b1891ac96339ee4d2d06e5487ee7c39198f000cba24a293348c5b484c60f
products:
  - Communications
---
# TMFTMForumTransformCatalogRequest

This Data Mapper is used in these IPs

- [TMFTMForumCreateCatalog](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumCreateCatalog.md)

## Input JSON

```@json
{
  "@schemaLocation": "https://mycsp.com:8080/tmf-api/schemas/Product/Catalog.schema.json",
  "@type": "Catalog",
  "catalogType": "ProductCatalog",
  "description": "",
  "lifecycleStatus": "Active",
  "name": "Catalog Wholesale Business",
  "relatedParty": [
{
  "@referredType": "Organization",
  "@schemaLocation": "https://mycsp.com:8080/tmf-api/schemas/EngagedParty/RelatedParty.schema.json",
  "@type": "RelatedParty",
  "href": "https://mycsp.com:8080/tmf-api/partyManagement/v4/organization/3426",
  "id": "3426",
  "name": "Broadly Broad Ltd",
  "role": "vendor"
}
],
  "validFor": {
  "endDateTime": "2024-03-25T00:00:00Z",
  "startDateTime": "2020-08-29T00:00:00Z"
},
"version": "1.0"
}
```

## Output JSON

```@json
{
"relatedParty": [
{
  "SObjectField": "vlocity_cmt__vendorAccount__c",
  "SObject": "Account",
  "RecordType.Name": "vendor",
  "Name": "Broadly Broad Ltd",
  "AccountNumber": "3426"
}
],
  "Name": "Catalog Wholesale Business",
  "@type": "Catalog",
  "vlocity_cmt__IsActive__c": true,
  "vlocity_cmt__StartDateTime__c": 1598659200000,
  "vlocity_cmt__EndDateTime__c": 1711324800000
}
```
