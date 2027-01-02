---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9f345d76681e933b7137956abf9617ae55b43535fe0bada254bfcee6af006a
title: Orchestration Inbound Events (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/resources/connect-resources-inbound-events.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-resources-inbound-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e725f8eb982bc0569c7aeed17202b53387d0ca721e778af40067dae0817800b0
products:
  - Automotive
---

# Orchestration Inbound Events (POST)

Orchestrate and process inbound events from external sources.

## Resource


```nolang
/connect/orchestration/inbound-events
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/orchestration/inbound-events
```

## Available Version

59.0

## HTTP Methods

POST

**See Also**  


-   [*Automotive Cloud Developer Guide*: REST Reference](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/auto_apis_rest_references.htm)

## Request Body for POST

### JSON Example with Engine Overheating and Low Battery Fault


```nolang
{
  "sourceSystemIdentifier": "102",
  "type": "Transmission Issue",
  "subtype": "Transmission Over Temperature",
  "category": "FAULT",
  "eventData": "{\"Event\":{\"vin\":\"EFGHTYUIF56789GH\",\"id\":\"0vLSE00000000G92AI\",\"businessSObjectType\":\"Vehicle\",\"faults\":[{\"code\":\"P0218\",\"type\":\"repair\",\"description\":\"Engine Overheating\"},{\"code\":\"P0219\",\"type\":\"repair\",\"description\":\"Low Battery Warning\"}],\"location\":{\"latitude\":34,\"longitude\":56},\"signals\":[{\"value\":\"34\",\"timeStamp\":\"2023-05-16T15:13:41.236Z\",\"dataType\":\"string\",\"unit\":\"cm\",\"name\":\"speed\"}]}}",
  "additionalEventCriteria": {
    "fieldList": [
      {
        "field": "priority__c",
        "value": "high"
      }
    ]
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​EventCriteria`|[Additional Criteria Input](https://developer.salesforce.com/docs/industries/automotive-cloud/requests/connect-requests-additional-criteria.md)|Additional criteria for event processing. It captures additional attributes of telematics events in key-value pairs for tailored actions and workflows based on specific events.|Optional|60.0|
|`category`|String|Category of the inbound event.|Optional|60.0|
|`eventData`|String|Data associated with the event from telematics provider.|Optional|60.0|
|`sourceSystem​Identifier`|String|ID to identify the source system.|Optional|60.0|
|`subtype`|String|Subtype of the inbound event.|Optional|60.0|
|`type`|String|Type of the inbound event.|Optional|60.0|

## Response Body for POST

[Inbound Event](https://developer.salesforce.com/docs/industries/automotive-cloud/responses/connect-responses-inbound-event-response.md)

