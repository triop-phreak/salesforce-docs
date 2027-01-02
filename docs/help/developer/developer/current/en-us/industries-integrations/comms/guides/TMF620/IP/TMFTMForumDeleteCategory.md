---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b30c9e2aeb0b96be5607edf4567215d8202c3938019ff395cdf98368cd9f302
title: TMFTMForumDeleteCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumDeleteCategory.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumDeleteCategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3993954fe06813d7dc38c1afe184bc338122b8ad614fe1dcfa472a78216928e0
products:
  - Communications
---
# TMFTMForumDeleteCategory

This IP contains DELETE implementation of TMF620 Category.

## Input JSON

```@json
{
  "id": "70d6c8b6-e817-c977-6413-db43087a9a17"
}
```

## Output JSON

Status code is 204 and no response body.
No response body in success case.

## Usage

This IP calls the [TMFOpenAPICategoryService.invokeMethod](https://developer.salesforce.com/docs/industries/communications/apex/TMFOpenAPICategoryService.md) Apex method.
