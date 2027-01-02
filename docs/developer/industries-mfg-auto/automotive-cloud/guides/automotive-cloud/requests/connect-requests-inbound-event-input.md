---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 024d06e862f0b2f457c0a268c68f4e85c308bd3df16517af59101114a016fead
title: Inbound Event Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/requests/connect-requests-inbound-event-input.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-requests-inbound-event-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89fa6e4b98aae97e1caf5957dbf2f9a3deb172343db059a164cab4e226753da8
products:
  - Automotive
---

# Inbound Event Input

Input representation of the request to process incoming events from a telematics provider.

## JSON Example with Engine Overheating and Low Battery Fault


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additional​EventCriteria`|[Additional Criteria Input](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-requests-additional-criteria.md)|Additional criteria for event processing. It captures additional attributes of telematics events in key-value pairs for tailored actions and workflows based on specific events.|Optional|60.0|
|`category`|String|Category of the inbound event.|Optional|60.0|
|`eventData`|String|Data associated with the event from telematics provider.|Optional|60.0|
|`sourceSystem​Identifier`|String|ID to identify the source system.|Optional|60.0|
|`subtype`|String|Subtype of the inbound event.|Optional|60.0|
|`type`|String|Type of the inbound event.|Optional|60.0|

