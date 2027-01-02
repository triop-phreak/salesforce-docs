---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a44cc89606a2794022c2d836ad153935a7eea8cc656410e5aa85df3c76df45b1
title: BatchApexErrorEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-batchapexerrorevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-batchapexerrorevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cc492f4265bb0fbc1ac37baa6f8bbbca68a80f54388d77da930db6f86495da2
products:
  - Salesforce Platform
---

# BatchApexErrorEvent

An event related to the BatchApexErrorEvent object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [BatchApexErrorEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_batchapexerrorevent.htm) in the *Object Reference for the Salesforce Platform* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncApexJobId`|Async Apex Job ID|string| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DoesExceedJobScopeMaxLength`|Item Values Max Length Exceeded|boolean| | | | |
|`EventUuid`|Event UUID For Platform Event|string| |36| | |
|`ExceptionType`|Exception Type Thrown|string| |200| | |
|`JobScope`|Items In Failed Batch|textarea| |40000| | |
|`Message`|Exception Message|string| |5000| | |
|`Phase`|Phase|string| |8| | |
|`ReplayId`|Replay ID For Platform Event|string| |1000| | |
|`RequestId`|Jetty Request ID|string| |18| | |
|`StackTrace`|Error Stack Trace|string| |5000| | |

