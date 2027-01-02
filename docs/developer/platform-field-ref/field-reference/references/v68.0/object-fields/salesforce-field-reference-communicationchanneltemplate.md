---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7426a68666072bcdb323f3a267414a7ca94118458824ac530b8ba184633341ab
title: CommunicationChannelTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-communicationchanneltemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-communicationchanneltemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11827477d64446322ab3aabf8128e7414c76228ddc8fa3d45316a6d140699c80
products:
  - Salesforce Platform
---

# CommunicationChannelTemplate

Represents the template for different communication channels. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CommunicationChannelTemplate in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommunicationChannelTypeId`|Communication Channel Type ID|reference| |18| | |
|`ContentIdentifier`|Content Identifier|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Communication Channel Template ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateContent`|Template Content|textarea| |384000| | |

## CommunicationChannelTemplateShare

Sharing for CommunicationChannelTemplate.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

