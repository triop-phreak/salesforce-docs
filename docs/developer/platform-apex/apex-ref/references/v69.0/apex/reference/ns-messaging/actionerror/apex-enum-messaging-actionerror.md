---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1b8b00b08463ce8dbb71e8b1a186129a774270f834abf3f49215a0797a19236
title: ActionError Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-messaging/actionerror/apex-enum-messaging-actionerror.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-messaging-actionerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2842958fe911ff507663d01d1bcc26ba9c4fe00a8aa60f022d81feba89a1aef2
products:
  - Salesforce Platform
---

# ActionError Enum

Specifies the error that occurred during the execution of an actionable notification.

## Enum Values

The following are the values of the `Messaging.ActionError` enum.

|Value|Description|
|-----|-----------|
|`ACCESS_DENIED`|Indicates that the user is not authorized to execute the action.|
|`ACTION_NOT_IMPLEMENTED`|Indicates that the action identifier is unsupported.|
|`INTERNAL_ERROR`|Indicates an internal error during execution of the action.|
|`INVALID_ACTION_PARAMETERS`|Indicates that the parameters passed to the methods for `Messaging.ActionableNotification.Builder` are invalid.|
|`INVALID_STATE`|Indicates an invalid state.|

