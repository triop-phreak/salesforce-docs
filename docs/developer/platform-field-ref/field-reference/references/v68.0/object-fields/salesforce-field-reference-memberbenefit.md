---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38c9483273e82c3f08ca8fac2aa1b589f85559ea5d10a1c384ce769501e56c25
title: MemberBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-memberbenefit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-memberbenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c507963723f9ade10321f01a3ec26df3e6de1883959a6353ba5824cfd1e32ec
products:
  - Salesforce Platform
---

# MemberBenefit

Represents details about a benefit that’s assigned to a loyalty program member and has a benefit action that’s triggered. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see MemberBenefit in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`BenefitId`|Benefit ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |1000| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Member Benefit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberId`|Member ID|reference| |18| | |
|`Name`|Member Benefit Name|string| |255| | |
|`PrimaryRefObjectRecord`|Primary Reference Object Record|string| |80| | |
|`PrimaryRefObjectRecordTitle`|Primary Reference Object Record Title|string| |255| | |
|`SourceType`|Source Type|picklist| |40| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MemberBenefitHistory

History for tracked fields of MemberBenefit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Member Benefit History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MemberBenefitId`|Member Benefit ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

