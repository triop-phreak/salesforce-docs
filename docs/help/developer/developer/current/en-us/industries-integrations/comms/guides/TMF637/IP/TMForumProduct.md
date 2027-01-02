---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9159b6d74bc777c701ab7515446baaaadf67664c2186b5fbbd6577d0089ef05c
title: TMForumProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF637/IP/TMForumProduct.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMForumProduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fd991ff0bd4b15e264322d05b7c39499ba20ac48ba18233f5cc0820f6fc6f45
products:
  - Communications
---
# TMForumProduct

This IP contains the GET Implementation for TMF637 API.

## Input JSON

```@json
{
    "id": "1b55a381-1782-56d6-a90a-2030798d6e4b",
    "fields": "name,description"
}
```

## Output JSON

```@json
{
  "href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1//1b55a381-1782-56d6-a90a-2030798d6e4b",
  "name": "TMForum",
  "id": "1b55a381-1782-56d6-a90a-2030798d6e4b",
  "description": "new desc"
}
```

## Called By

This IP calls the [TMFOpenAPIProductInventoryService.getAssets](https://developer.salesforce.com/docs/industries/communications/apex/TMFOpenAPIProductInventoryService.md) Apex method and the following Data Raptors:

- [TMFTMForumTransformProductRequest](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformProductRequest.md)
- [TMFTMForumTransformProductResponse](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformProductResponse.md)
