---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88fbe86dc3a1f4f145b35a746b19481278c18911203dfb53da1ba8c7cfdb70cc
title: Inbound Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/responses/connect-responses-inbound-event-response.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-responses-inbound-event-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34ba4350d81bc0ed33f0e2f2ada590ab43aca516a7a76f3bebe1621f50684e88
products:
  - Automotive
---

# Inbound Event

Output representation of the events processing request during incoming events.

## Sample Response


```nolang
{
  "sourceSystemIdentifier": "123",
  "status": "SUCCESS",
  "errors": [
    {
      "code": "CREATE_OR_UPDATE_RECORD_FAILED",
      "message": "Object: Vehicle, Error Message: duplicate value found: VehicleIdentificationNumber duplicates value on record with id: 0vLxx0000002d7eAI"
    }
  ],
  "actionResponse": [
    {
      "actionName": "action1",
      "actionOutput": {
        "key1": "value1",
        "key2": "value2"
      }
    },
    {
      "actionName": "action2",
      "actionOutput": {
        "key1": "value1",
        "key2": "value2"
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`action​Response`|[Action Response[]](connect-responses-action-response.md)|Action response of the inbound events.|Small, 60.0|60.0|
|`errors`|[Error Response[]](connect-responses-error-message.md)|Error details if the request failed to process.|Small, 59.0|59.0|
|`source​System​Identifier`|String|Event ID that correlates to the inbound event.|Small, 59.0|59.0|
|`status`|String|Status of the inbound event API.|Small, 59.0|59.0|

