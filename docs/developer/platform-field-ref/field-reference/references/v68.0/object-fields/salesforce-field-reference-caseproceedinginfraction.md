---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a2a4b2043e6c30f2e22d72cdeb8030c019bc22aaffd021c854a29d2e3cbd19c
title: CaseProceedingInfraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-caseproceedinginfraction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-caseproceedinginfraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 215b7e9b8ffa2c8fffb546d342a5b73a36b7777162d73e4a449b4ee118eaa633
products:
  - Salesforce Platform
---

# CaseProceedingInfraction

Represents the association between an infraction and its corresponding case proceeding. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CaseProceedingInfraction in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseProceedingId`|Case Proceeding ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Case Proceeding Infraction ID|id| |18| | |
|`InfractionId`|Regulatory Code Violation ID|reference| |18| | |
|`InfractionReportingReason`|Infraction Reporting Reason|string| |255| | |
|`InfractionReportingType`|Infraction Reporting Type|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CaseProceedingInfractionHistory

History for tracked fields of CaseProceedingInfraction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseProceedingInfractionId`|Case Proceeding Infraction ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Case Proceeding Infraction History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

