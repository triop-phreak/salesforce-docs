---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f66e4d481426801a47c0a04764db375b721710bd3b645ad4e31d1e4425bcb4e
title: MessagingChannelUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messagingchannelusage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messagingchannelusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe0f370e6a1f8850b1bb9f60cd7175197c7395c134514b282b543cc65b36a70c
products:
  - Salesforce Platform
---

# MessagingChannelUsage

Represents the status of an enhanced Messaging channel or of an application in a Unified Messaging channel. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingChannelUsage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingchannelusage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConsentType`|Consent Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeploymentStatus`|Deployment Status|picklist| |255| | |
|`DeploymentType`|Deployment Type|picklist| |255| | |
|`DisabledTime`|Disabled Time|datetime| | | | |
|`ErrorDetails`|Error Details|string| |40| | |
|`ErrorReason`|Error Reason|picklist| |255| | |
|`Id`|Messaging Channel Usage ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Modified On|datetime| | | | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`RoutingOverride`|Routing Override|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

