---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd37fa7b8b1ef5a617ca0ac3ff4dfe4e35f5c5de9a56abdb5940904394695e87
title: TMFTMForumPatchCategoryInputTransform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/DR/TMFTMForumPatchCategoryInputTransform.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumPatchCategoryInputTransform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d40b9585c67a6b9060531eb938c44ab13ea89cd8fae9830cb86d9eee17cb889e
products:
  - Communications
---
# TMFTMForumPatchCategoryInputTransform

This Data Mapper is used in the [TMFTMForumPatchCategory](https://developer.salesforce.com/docs/industries/communications/IP/TMFTMForumPatchCategory.md) IP.

## Input JSON

```@json
{
  "patch_id": "432b3763-2233-65cd-8ba3-a67a035aab74",
  "name": "Postpaid Addon updated",
  "description": "A category to hold all available cloud service offers updated",
  "subCategory": [
{
  "name": "Cloud Services retest4",
  "id": "f5a2cf7f-8405-baeb-2a83-f371aa89a303"
}
],
"productOffering": [
{
  "id": "edeafc77-336c-f915-bf13-78d65284de5c",
  "name": "50 GB Data Postpaid Addon"
}
]
}
```

## Output JSON

```@json
{
"productOffering": [
{
  "Name": "50 GB Data Postpaid Addon",
  "vlocity_cmt__GlobalKey__c": "edeafc77-336c-f915-bf13-78d65284de5c"
}
],
"subCategory": [
{
  "Name": "Cloud Services retest4",
  "vlocity_cmt__GlobalKey__c": "f5a2cf7f-8405-baeb-2a83-f371aa89a303"
}
],
  "Name": "Postpaid Addon updated",
  "vlocity_cmt__GlobalKey__c": "432b3763-2233-65cd-8ba3-a67a035aab74",
  "vlocity_cmt__Description__c": "A category to hold all available cloud service offers updated"
}
```
