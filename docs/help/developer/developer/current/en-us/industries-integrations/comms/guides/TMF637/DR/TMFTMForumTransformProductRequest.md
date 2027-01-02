---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32ee1408df22c376519f8c8d3356e8a62b09816cc02ca4c249a46b17f34dcb92
title: TMFTMForumTransformProductRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF637/DR/TMFTMForumTransformProductRequest.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformProductRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e31f5f87e7f12fb21953ceedaee865ace5f9d331509a4bd264699bc5f3e0599
products:
  - Communications
---
# TMFTMForumTransformProductRequest

This Data Mapper is responsible for transforming the request from TMForum data model to Vlocity Data Model for ProductInventory.

## Input JSON

```@json
{
  "description": "Asset illustration sample",
  "isBundle": "Simple",
  "name": "TMForum Asset"
}
```

## Output JSON

```@json
{
  "name": "TMForum Asset",
  "Product2.vlocity_cmt__SpecificationSubType__c": "Simple",
  "Description": "Asset illustration sample"
}
```
