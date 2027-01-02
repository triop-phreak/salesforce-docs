---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8c6fab5aa9eb6b0d3ca3f109aae543f90525e568e8812623136ae50a2a14670
title: PlatformStatusAlertEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-platformstatusalertevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-platformstatusalertevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 759f0c15bbc968e6fb3e87145adf598d25ff806c1eeccc5f0f839f63798b3188
products:
  - Salesforce Platform
---

# PlatformStatusAlertEvent

An event related to the PlatformStatusAlertEvent object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PlatformStatusAlertEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_platformstatusalertevent.htm) in the *Object Reference for the Salesforce Platform* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiErrorCode`|API Error Code|string| |200| | |
|`ComponentName`|Component Name|string| |200| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventUuid`|Platform Event UUID|string| |36| | |
|`ExtendedErrorCode`|Extended Error Code|string| |200| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReplayId`|Replay ID For Platform Event|string| |1000| | |
|`RequestId`|Jetty Request ID|string| |22| | |
|`ServiceJobId`|Service Job Id|string| |100| | |
|`ServiceName`|Service Name|string| |200| | |
|`StatusType`|Status Type|string| |50| | |
|`SubComponentName`|Sub Component Name|string| |200| | |
|`Subject`|Subject|string| |1000| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |80| | |

