---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b3e777bb763fff2a97bb2cd69a37a2cc99e490a4ca1e4e2d86378b48620d6a9
title: BranchUnitRelatedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-branchunitrelatedrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-branchunitrelatedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13b8d138b549155e30d7485b3e24e31ba9cb6b0d06bfb7e46b4d0b45f4d1a902
products:
  - Salesforce Platform
---

# BranchUnitRelatedRecord

Represents a record such as a case or account that is associated with or attributed to a branch unit. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BranchUnitRelatedRecord in the *Financial Services Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`BranchUnitId`|Branch Unit ID|reference| |18| | |
|`BusinessUnitMemberId`|Business Member ID|reference| |18| | |
|`Comment`|Comment|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Branch Unit Related Record ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Reason`|Reason|picklist| |40| | |
|`RelatedObjectName`|Related Object Name|picklist| |255| | |
|`RelatedRecordAssocCriteriaId`|Related Record Association ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

