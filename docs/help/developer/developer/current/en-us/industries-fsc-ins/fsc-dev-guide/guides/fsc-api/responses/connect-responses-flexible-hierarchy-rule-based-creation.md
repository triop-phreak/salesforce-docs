---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fab01ea642e61620249084f13998050a62f6685d87d7071a8f53f9cb61841256
title: Flexible Hierarchy Rule-Based Creation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-rule-based-creation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-rule-based-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc0431976216552b1ddf9e2577b1efa6b627629c9f57b0ec7bf0005bc27efd06
products:
  - Financial Services
---

# Flexible Hierarchy Rule-Based Creation Response

Output representation of the status of an asynchronous request to create or update flexible hierarchies by applying relationship graph definition rules.

## JSON Example


```nolang
{
  "asyncRequestId": "1qGRG00000001AMA2",
  "hierarchyCount": 1532,
  "ignoredRootRecordIds": [],
  "responseStatus": {
    "statusCode": 200,
    "message": "The request was accepted, and the hierarchy generation job started. Validation runs automatically when the job completes."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`asyncRequestId`|String|ID of the asynchronous request to track the hierarchy generation job.|Big, 68.0|68.0|
|`hierarchyCount`|Integer|Number of flexible hierarchies that are queued for processing.|Big, 68.0|68.0|
|`ignoredRootRecordIds`|String[]|IDs of records that aren't processed because either a hierarchy already exists or the specified hierarchy can't be resolved.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Status code and message for the request.|Big, 68.0|68.0|

