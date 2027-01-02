---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 163e1024072aa1b48fa7a5f2ff53e31a510d10226aecfcd86b393abf472dc03e
title: LoyaltyProgramProcessRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogramprocessrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogramprocessrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 380774e32a5003af272a594258ca342a6987dbc3f25952c4567c4c1f9c685d3a
products:
  - Salesforce Platform
---

# LoyaltyProgramProcessRule

Represents the details of a rule in a loyalty program process. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramProcessRule in the *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |1000| | |
|`Id`|Process Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProcessEligibilityRule`|Process Eligibility Rule|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramProcessId`|Program Process ID|reference| |18| | |
|`Name`|Process Rule Name|string| |255| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyProgramProcessRuleHistory

History for tracked fields of LoyaltyProgramProcessRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Process Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyProgramProcessRuleId`|Process Rule ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

