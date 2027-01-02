---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eea1c0ce3be0dba4409ca6cf54ceff0cfac0826042b55e23321f76156ccf34c6
title: EmailTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b1dbaaf070ee04f2219190675ed56e343d5603b2c9a3dc3a55fa8d1aa8c0674
products:
  - Salesforce Platform
---

# EmailTemplate

Represents a template for an email, mass email, list email, or Sales Engagement email. Supported in first-generation managed packages only.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailtemplate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiVersion`|API Version|double| | |18|1|
|`Body`|Email Body|textarea| |384000| | |
|`BrandTemplateId`|Letterhead ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeliveryRate`|Delivery Rate|percent| | |5|2|
|`Description`|Description|string| |4000| | |
|`DeveloperName`|Template Unique Name|string| |80| | |
|`Encoding`|Encoding|picklist| |40| | |
|`EnhancedLetterheadId`|Enhanced Letterhead ID|reference| |18| | |
|`FolderId`|Folder ID|reference| |18| | |
|`FolderName`|Folder Name|string| |256| | |
|`HtmlValue`|HTML Value|textarea| |384000| | |
|`Id`|Email Template ID|id| |18| | |
|`IsActive`|Available For Use|boolean| | | | |
|`IsBuilderContent`|Made in Email Template Builder|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastUsedDate`|Last Used Date|datetime| | | | |
|`Markup`|Markup|textarea| |1048576| | |
|`Name`|Email Template Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedEntityType`|Custom Object Definition ID|picklist| |40| | |
|`Subject`|Subject|string| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateStyle`|Style|picklist| |40| | |
|`TemplateType`|Template Type|picklist| |40| | |
|`TimesUsed`|Times Used|int|9| | | |
|`TotalDelivered`|Total Delivered|int|9| | | |
|`TotalHardBounced`|Total Hard Bounces|int|9| | | |
|`TotalOpens`|Total Opens|int|9| | | |
|`TotalOutOfOffice`|Total Out Of Office|int|9| | | |
|`TotalReplies`|Total Replies|int|9| | | |
|`TotalSent`|Total Sent|int|9| | | |
|`TotalSoftBounced`|Total Soft Bounces|int|9| | | |
|`TotalTrackedLinkClicks`|Total Tracked Link Clicks|int|9| | | |
|`TotalTrackedSent`|Total Tracked Sent|int|9| | | |
|`TotalUntrackedSent`|Total Untracked Sent|int|9| | | |
|`UiType`|UI Type|picklist| |40| | |
|`UniqueOpens`|Unique Opens|int|9| | | |
|`UniqueReplies`|Unique Replies|int|9| | | |
|`UniqueTrackedLinkClicks`|Unique Tracked Link Clicks|int|9| | | |

