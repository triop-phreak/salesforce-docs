---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8287843e52e63d73f1186193c9e01cfebbc5aeb228f7d3def0bb1e75bc57ea70
title: UriEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-urievent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-urievent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1deb3e8f947b07ceb59303fa0d894352047640492d6ea63d4bc6c6378924ab81
products:
  - Salesforce Platform
---

# UriEvent

Detects when a user creates, accesses, updates, or deletes a record in Salesforce Classic only. Doesn't detect record operations done through a Visualforce page or Visualforce page views. UriEvent and is a big object that stores the event data of UriEventStream. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see UriEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`Id`|URI Event ID|id| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`Message`|Message|string| |10000| | |
|`Name`|Name|string| |255| | |
|`Operation`|Operation|picklist| |255| | |
|`OperationStatus`|Operation Status|picklist| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`QueriedEntities`|Queried Entities|string| |1000| | |
|`RecordId`|Record ID|reference| |18| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`UserType`|User Type|picklist| |255| | |
|`Username`|Username|string| |255| | |

