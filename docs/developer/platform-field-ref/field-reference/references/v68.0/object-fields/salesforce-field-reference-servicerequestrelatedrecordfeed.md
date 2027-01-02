---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d2df8b7eb50f9b249c9053021d62863165fb3563478b47c926f95814b2e2673
title: ServiceRequestRelatedRecordFeed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-servicerequestrelatedrecordfeed.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-servicerequestrelatedrecordfeed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a62d7de9fa5a3b3d2c97459d42587839480ae2d84f13b8e72152171de7bda4a9
products:
  - Salesforce Platform
---

# ServiceRequestRelatedRecordFeed

Feed tracking for ServiceRequestRelatedRecord.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

