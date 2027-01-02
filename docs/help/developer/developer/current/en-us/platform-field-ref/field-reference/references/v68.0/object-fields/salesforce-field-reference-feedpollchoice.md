---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c33b2279d65504f45897b9e030484753e1f7660ad943596e24ca94bc5a896d08
title: FeedPollChoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-feedpollchoice.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-feedpollchoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a63221ec94478cf276e1fa952ba80ca4d1d104e9788cf1cd1a297ae0e07a992a
products:
  - Salesforce Platform
---

# FeedPollChoice

Shows the choices for a poll posted in the feed. This object is available in API version 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FeedPollChoice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feedpollchoice.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChoiceBody`|ChoiceBody|textarea| |100| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FeedItemId`|Feed Item ID|reference| |18| | |
|`Id`|Feed Poll Choice ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Position`|Position|int|9| | | |

