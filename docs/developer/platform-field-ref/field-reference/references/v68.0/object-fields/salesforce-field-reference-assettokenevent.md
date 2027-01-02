---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d8e779f8fbfe42316d8089df91ffd61db172129fbf31cd6716320057ba821e5
title: AssetTokenEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assettokenevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assettokenevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 988b859b6d902296fe3e15524b9d0dc42fff79a08268d602121df6660afb9b77
products:
  - Salesforce Platform
---

# AssetTokenEvent

An event related to the AssetTokenEvent object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetTokenEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assettokenevent.htm) in the *Object Reference for the Salesforce Platform*, *Platform Events Developer Guide*, and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActorTokenPayload`|Actor Token Payload|textarea| |6000| | |
|`AssetId`|Asset ID|reference| |18| | |
|`AssetName`|Asset Name|string| |255| | |
|`AssetSerialNumber`|Asset Serial Number|string| |255| | |
|`ConnectedAppId`|Connected App ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeviceId`|Device ID|string| |255| | |
|`DeviceKey`|Device Key|textarea| |2000| | |
|`EventUuid`|Event UUID|string| |36| | |
|`Expiration`|Expiration|datetime| | | | |
|`ExternalClientApplicationId`|External Client Application ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`UserId`|User ID|reference| |18| | |

