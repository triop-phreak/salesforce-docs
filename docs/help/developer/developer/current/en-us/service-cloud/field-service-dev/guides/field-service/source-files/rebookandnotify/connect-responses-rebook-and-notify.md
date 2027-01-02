---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e6bbe7395f86139dac5aabb7f9b98189bee5023a88df926c707d72c757cbe9e
title: Rebook And Notify
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/rebookandnotify/connect-responses-rebook-and-notify.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/connect-responses-rebook-and-notify.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90996e6813516250136c084f4286739aed2b2d792905e8d27531202d3de30c6d
products:
  - Field Service
---

# Rebook And Notify

Output representation of the rebook and notify request.

## JSON Example

```nolang
{
  "errorCode": 0,
  "errorMessage": "",
  "requestId": "0Xx5g0000008AbCEAU",
  "status": "Completed"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|Integer|A unique code representing the reason for the failure.|Small, 64.0|64.0|
|`errorMessage`|String|The reason for the failure.|Small, 64.0|64.0|
|`requestId`|String|The ID of the ConvMessageSendActionRequest record created by the request that's used to track the message’s progress.|Small, 64.0|64.0|
|`status`|String|Defines whether the process completed successfully. Possible values are: <ul><li>`Completed`​The operation successfully completed.</li><li>`Failed`​The operation failed.</li></ul>|Small, 64.0|64.0|

