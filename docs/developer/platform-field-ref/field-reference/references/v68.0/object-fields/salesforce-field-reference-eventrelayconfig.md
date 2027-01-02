---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f03b487819be41e0f9b6418a18aabf9aa302d596f159522a329b35fe60c372d
title: EventRelayConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-eventrelayconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-eventrelayconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28fb44095e578e0ba9f90f656956a23003b1a7c4abfd91d4c50bc740f6a47710
products:
  - Salesforce Platform
---

# EventRelayConfig

Represents the configuration of an event relay, which relays platform events and change data capture events from Salesforce to Amazon EventBridge. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EventRelayConfig](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventrelayconfig.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DestinationResourceName`|Destination Resource Name|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`EventChannel`|Relayed Event Channel|picklist| |255| | |
|`Id`|Event Relay Config ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RelayOption`|Event Relay Config Option|textarea| |4000| | |
|`State`|Event Relay Config State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Event Relay Usage Type|picklist| |255| | |

