---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d37669055ca93da7b9f273d781e985e2b6628146f62c6e9589cedcb208ba9592
title: EmailContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c879d5fc90f6c9a37df88af8e2cc4cf0f6e633a3ffcf53a7d4d560303bb5a81
products:
  - Salesforce Platform
---

# EmailContent

Represents a marketing email asset for use with Account Engagement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailContent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailcontent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClickThroughRate`|Total Click Through Rate|percent| | |5|2|
|`ClickToOpenRatio`|Click to Open Ratio|percent| | |5|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeliveryRate`|Delivery Rate|percent| | |5|2|
|`Description`|Description|textarea| |4000| | |
|`HtmlBody`|HTML Body|textarea| |384000| | |
|`Id`|Email Content ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ManagedContentId`|Managed Content ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OpenRate`|Open Rate|percent| | |5|2|
|`OptOutRate`|Opt Out Rate|percent| | |5|2|
|`SpamComplaintRate`|Spam Complaint Rate|percent| | |5|2|
|`Subject`|Subject|textarea| |3000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateId`|Email Template ID|reference| |18| | |
|`TextBody`|Text Body|textarea| |384000| | |
|`TotalDelivered`|Total Delivered|int|9| | | |
|`TotalHardBounced`|Total Hard Bounces|int|9| | | |
|`TotalOpens`|Total Opens|int|9| | | |
|`TotalSent`|Total Sent|int|9| | | |
|`TotalSoftBounced`|Total Soft Bounces|int|9| | | |
|`TotalSpamComplaints`|Total Spam Complaints|int|9| | | |
|`TotalTrackedLinkClicks`|Total Clicks|int|9| | | |
|`UniqueClickThroughRate`|Unique Click Through Rate|percent| | |5|2|
|`UniqueOpens`|Unique Opens|int|9| | | |
|`UniqueOptOuts`|Unique Opt Outs|int|9| | | |
|`UniqueTrackedLinkClicks`|Unique Clicks|int|9| | | |

## EmailContentFeed

Feed tracking for EmailContent.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

