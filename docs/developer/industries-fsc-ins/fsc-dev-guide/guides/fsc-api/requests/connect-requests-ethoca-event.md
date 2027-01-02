---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05defa905581889b5395935260eed5c38a9261a485a47e3cccf25a29130b591a
title: Ethoca Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-ethoca-event.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-ethoca-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50133d06a2693b3d73fad53a0b78da43e73f3abb16692d22c8968312e980780c
products:
  - Financial Services
---

# Ethoca Event

Ethoca event payload.

## JSON Example


```nolang
{
  "id": "3a375ce5-5e1d-40a7-97b5-1514a0876364",
  "eventType": "Batch Processed",
  "resourceLink": {
    "resource": "https://www.ethocaweb.com/ethoca-rest/rest/api/v1/transactions/batch/3a375ce5-5e1d-40a7-97b5-1514a0876364"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`eventType`|String|Type of event.|Required|60.0|
|`id`|String|ID of the event.|Required|60.0|
|`resourceLink`|[Ethoca Links](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-ethoca-links.md)|Resource link for the event.|Required|60.0|

