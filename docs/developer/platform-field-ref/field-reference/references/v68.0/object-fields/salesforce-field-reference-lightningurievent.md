---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2f7d7b22fc461604f25a7c8784a7057a03e0397ee585f9c978b4bb024ac3cce
title: LightningUriEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-lightningurievent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-lightningurievent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7e2a3072ce98d239a5471a4045781c38b098dbfc9e48477c8d44f1e22c345ec
products:
  - Salesforce Platform
---

# LightningUriEvent

Detects when a user creates, accesses, updates, or deletes a record in Lightning Experience only. LightningUriEvent is a big object that stores the event data of LightningUriEventStream. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LightningUriEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppName`|Application Name|string| |255| | |
|`ConnectionType`|Connection Type|string| |255| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeviceId`|Device ID|string| |255| | |
|`DeviceModel`|Device Model|string| |255| | |
|`DevicePlatform`|Device Platform|string| |255| | |
|`DeviceSessionId`|Device Session ID|string| |255| | |
|`Duration`|Duration|double| | |18|0|
|`EffectivePageTime`|Effective Page Time|double| | |18|0|
|`EffectivePageTimeDeviationErrorType`|Effective Page Time Deviation Error Type|string| |255| | |
|`EffectivePageTimeDeviationReason`|Effective Page Time Deviation Reason|string| |255| | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`HasEffectivePageTimeDeviation`|Has Effective Page Time Deviation|boolean| | | | |
|`Id`|Lightning URI Event ID|id| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`Operation`|Operation|picklist| |255| | |
|`OsName`|OS Name|string| |255| | |
|`OsVersion`|OS Version|string| |255| | |
|`PageStartTime`|Page Start Time|datetime| | | | |
|`PageUrl`|Page URL|url| |255| | |
|`PreviousPageAppName`|Previous Page App Name|string| |255| | |
|`PreviousPageEntityId`|Previous Page Entity ID|reference| |18| | |
|`PreviousPageEntityType`|Previous Page Entity Type|string| |255| | |
|`PreviousPageUrl`|Previous Page URL|url| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`QueriedEntities`|Queried Entities|string| |1000| | |
|`RecordId`|Record ID|reference| |18| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`RoleId`|Role ID|reference| |18| | |
|`SdkAppType`|SDK App Type|string| |255| | |
|`SdkAppVersion`|SDK App Version|string| |255| | |
|`SdkVersion`|SDK Version|string| |255| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserAgent`|User Agent|string| |512| | |
|`UserId`|User ID|reference| |18| | |
|`UserType`|User Type|picklist| |255| | |
|`Username`|Username|string| |255| | |

