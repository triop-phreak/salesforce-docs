---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 382355376f4d64dd8dbe35d9bc1b6dbcfab065a1c7c616e6b496a19227ead052
title: Content Hub Item Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-content-hub-item-collection.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-content-hub-item-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c416ebbf4e585510eccab02a81c67c306e4de70061c97653149333dce8454cb3
products:
  - Health
---

# Content Hub Item Collection

Collection of items (folders and files) within a specified Content Hub repository hierarchy.

## JSON example


```nolang
{
  "items": [
    {
      "externalId": "referrals/",
      "name": "referrals",
      "isFolder": true
    },
    {
      "externalId": "case1.pdf",
      "name": "case1.pdf",
      "title": "case1",
      "isFolder": false,
      "fileExtension": "pdf",
      "contentSize": 248213,
      "modifiedDate": "2026-05-19T06:22:40.000+0000"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`items`|List\<[Content Hub Item](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-content-hub-item.md)>|List of items within the given repository path.|

