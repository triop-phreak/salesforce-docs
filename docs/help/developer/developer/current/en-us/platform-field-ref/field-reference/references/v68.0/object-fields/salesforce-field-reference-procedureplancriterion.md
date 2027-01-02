---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d95b2ecd1899b4ac57c2dc9cd1eedd5d2425c10a73eefa93862a0e07260b1f81
title: ProcedurePlanCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-procedureplancriterion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-procedureplancriterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 686fded4d2b8b8c73e8e43ca5c7db22ac67e80e408da7358e4bac072a3f87d10
products:
  - Salesforce Platform
---

# ProcedurePlanCriterion

The procedure plan option associated with the procedure plan criterion record. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProcedurePlanCriterion in the *Salesforce Pricing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualValue`|Actual Value|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Data Type|picklist| |255| | |
|`FieldPath`|Field Path|string| |255| | |
|`Id`|Procedure Plan Criterion ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ObjectField`|Object Field|string| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`ProcedurePlanOptionId`|Procedure Plan Option ID|reference| |18| | |
|`Sequence`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

