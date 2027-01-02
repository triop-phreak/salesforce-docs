---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01516c9e95c0b47b5289691c8f471d11213c1109860a2d2c2e409b54a9b86deb
title: UriEventStream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-urieventstream.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-urieventstream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b17f0a3318653694308af4860c8f333da6cc3a6b2c630033467b52d2fb99fbd5
products:
  - Salesforce Platform
---

# UriEventStream

Detects when a user creates, accesses, updates, or deletes a record in Salesforce Classic only. Doesn't detect record operations done through a Visualforce page or Visualforce page views. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see UriEventStream in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`LoginKey`|Login Key|string| |24| | |
|`Message`|Message|string| |10000| | |
|`Name`|Name|string| |255| | |
|`Operation`|Operation|picklist| |255| | |
|`OperationStatus`|Operation Status|picklist| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`QueriedEntities`|Queried Entities|string| |1000| | |
|`RecordId`|Record ID|string| |18| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`UserType`|User Type|picklist| |255| | |
|`Username`|Username|string| |255| | |

