---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 940883d4e4cda77c29449892888cff4ed6aed1e716701ee727b4d5c5bbd033ba
title: ContentNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentnotification.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60d3ee479b6ea3bde8cbc36598673d3d6fd26c4bd7f4a26146a7e27d897d278d
products:
  - Salesforce Platform
---

# ContentNotification

Represents a notification for a file. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentNotification](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentnotification.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`EntityIdentifierId`|Entity ID|reference| |18| | |
|`EntityType`|Entity Type|string| |20| | |
|`Id`|ContentNotification ID|id| |18| | |
|`Nature`|Nature|string| |20| | |
|`Subject`|Subject|textarea| |333| | |
|`Text`|Text|textarea| |666| | |
|`UsersId`|User ID|reference| |18| | |

