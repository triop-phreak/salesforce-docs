---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 200d0e4886ef696257243d9f0bd2c725eaee12be58790f1b0a2be6929bc3e486
title: ActionError Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_Messaging_ActionError.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Messaging_ActionError.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ad2296e2cc5fdfd21844e68c2a55c2f6041b4b90fb73091c29b0ea0e7f73320
description: Specifies the error that occurred during the execution of an actionable notification.
---
# ActionError Enum

Specifies the error that occurred during the execution of an actionable notification.

## Enum Values

The following are the values of the Messaging.ActionError enum.

| Value | Description |
| --- | --- |
| ACCESS\_DENIED | Indicates that the user is not authorized to execute the action. |
| ACTION\_NOT\_IMPLEMENTED | Indicates that the action identifier is unsupported. |
| INTERNAL\_ERROR | Indicates an internal error during execution of the action. |
| INVALID\_ACTION\_PARAMETERS | Indicates that the parameters passed to the methods for Messaging.ActionableNotification.Builder are invalid. |
| INVALID\_STATE | Indicates an invalid state. |