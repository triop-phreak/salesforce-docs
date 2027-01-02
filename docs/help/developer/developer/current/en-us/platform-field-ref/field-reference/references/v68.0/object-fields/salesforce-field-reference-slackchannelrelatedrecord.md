---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a47c106f006e6c869214755a9b941501e0f7a9267fdff934bc6ca8e642d475b
title: SlackChannelRelatedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-slackchannelrelatedrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-slackchannelrelatedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a2a3085466b957141f232fb646f1cfe94f2245f49f926c0861c6d3272bb5eeb
products:
  - Salesforce Platform
---

# SlackChannelRelatedRecord

Represents the related record mapping between a Slack channel and a Salesforce record that’s made when you create a Salesforce channel. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SlackChannelRelatedRecord](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_slackchannelrelatedrecord.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Slack Channel Related Record ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`RelatedRecord`|Related Record ID|string| |255| | |
|`SlackChannel`|Slack Channel ID|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TopLevelTeam`|Top Level Team ID|string| |255| | |

