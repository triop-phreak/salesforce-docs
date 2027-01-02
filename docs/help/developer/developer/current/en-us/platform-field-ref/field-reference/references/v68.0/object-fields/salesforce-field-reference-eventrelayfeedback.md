---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e6e6f30ba6fd2bea544e982cedb9ed46884d9f22055a010340c43affc70e2d8
title: EventRelayFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-eventrelayfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-eventrelayfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa9a41b6895d7cee416cf1753104e7a0e96789b6fe9b282a43e30187cd3d7b9e
products:
  - Salesforce Platform
---

# EventRelayFeedback

Represents execution state information about an event relay from Salesforce to Amazon EventBridge for platform events and change data capture events. Query this object to get information such as the event relay status and any error message. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EventRelayFeedback](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventrelayfeedback.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ErrorCode`|Error Code|string| |128| | |
|`ErrorIdentifier`|Error Identifier|string| |255| | |
|`ErrorMessage`|Error Message|textarea| |1024| | |
|`ErrorTime`|Error Time|datetime| | | | |
|`EventRelayConfigId`|Event Relay Config ID|reference| |18| | |
|`EventRelayNumber`|Event Relay Feedback Name|string| |255| | |
|`Id`|Event Relay Feedback ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastRelayedEventTime`|Last Relayed Event Timestamp|datetime| | | | |
|`RemoteResource`|Remote Resource|string| |255| | |
|`Status`|Current Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Event Relay Usage Type|picklist| |255| | |

