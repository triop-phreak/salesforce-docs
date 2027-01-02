---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34216bb3fec711564db7f971b3902ba34748bc2cef65e1cd710cd3f532853781
title: LogoutEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-logoutevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-logoutevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6d9d16b8499116693b75c2cf18831577b7623dd7b77dc4aab3521a6faac5066
products:
  - Salesforce Platform
---

# LogoutEvent

Tracks user UI logouts. A logout event records a successful user logout from your org’s UI. LogoutEvent is a big object that stores the event data of LogoutEventStream. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LogoutEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`Id`|Logout Event ID|id| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |255| | |
|`UserId`|User ID|reference| |18| | |
|`Username`|Username|string| |80| | |

