---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5feac30033ac915360eb5a27de90be41b5b28f3932dcd2fc0e36820ba34853b3
title: OmniTrackingEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnitrackingevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnitrackingevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0a830c1485784c6d7206999c95d0ec27d10e44e2ed62a2b73c215e7dd9383ac
products:
  - Salesforce Platform
---

# OmniTrackingEvent

Notifies subscribers about a user interaction with a FlexCard or OmniScript that's tracked for OmniAnalytics. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OmniTrackingEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionContainerName`|Action Container Name|string| |255| | |
|`ComponentType`|Component Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventName`|Event Name|string| |255| | |
|`EventPayload`|Event Payload|textarea| |131072| | |
|`EventUuid`|Event Uu Id|string| |36| | |
|`ReplayId`|Replay Id|string| |1000| | |
|`Timestamp`|Timestamp|datetime| | | | |
|`TrackingCategory`|Tracking Category|string| |40| | |
|`TrackingGroup`|Tracking Group|string| |18| | |

