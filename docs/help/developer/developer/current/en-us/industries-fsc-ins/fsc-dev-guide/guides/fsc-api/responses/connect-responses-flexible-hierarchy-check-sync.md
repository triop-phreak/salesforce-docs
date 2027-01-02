---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c3e43577f559a805f6318dcd612034a32bacd4baed58bec64844390162e9af3
title: Flexible Hierarchy Check Sync Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-check-sync.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-check-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b38630fe88dd70981558183b09ee6a681f2d83597f1ea071f45945df3043496
products:
  - Financial Services
---

# Flexible Hierarchy Check Sync Response

Status of an asynchronous request to evaluate whether rule-based flexible hierarchies are synchronized with their source data.

## JSON Example


```nolang
{
  "asyncRequestId": "1qGxx00000001AbEAI",
  "responseStatus": {
    "statusCode": 200,
    "message": "The flexible hierarchy was added to the synchronization check queue."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`asyncRequestId`|String|ID of the asynchronous job to track the synchronization evaluation. Empty when no hierarchies are added to the queue.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Response status of Flexible Hierarchy API requests that include a status code and a message.|Big, 68.0|68.0|

