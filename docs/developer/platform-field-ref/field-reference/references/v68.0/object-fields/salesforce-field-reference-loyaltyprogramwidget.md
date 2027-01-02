---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbc2ef313359e0835660587b898e5c1a3795352c641fb0a29bf75ff82c77f52e
title: LoyaltyProgramWidget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogramwidget.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogramwidget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1293f896dd04bef346b138cee9a5f1e760a020999c0b02d78be62bd3de40f25
products:
  - Salesforce Platform
---

# LoyaltyProgramWidget

Represents the configuration of a widget that a user can apply to the out-of-the-box widget templates and FlexCards provided by Omnistudio. The configuration helps implement custom UI changes, such as promotion type, promotion tag line, and so on for a user. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramWidget in the *Loyalty Management Developer Guide* and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomizedContent`|Customized Content|textarea| |128000| | |
|`Description`|Description|string| |255| | |
|`Id`|Loyalty Program Widget ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProgramId`|Loyalty Program ID|reference| |18| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`PromotionStageId`|Promotion Stage ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateName`|Template Name|string| |255| | |
|`TemplateVersion`|Template Version|int|9| | | |

## LoyaltyProgramWidgetShare

Sharing for LoyaltyProgramWidget.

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

