---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f47d5bdd1533b0b4dd882dc70453a015e895ba601267fd284d5e8c18b17a15ce
title: PayGradeStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paygradestep.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paygradestep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eac84d7aa2e62b20835d75bbef9c1d0e9af47cd242320598fbdf9c8927f8253
products:
  - Salesforce Platform
---

# PayGradeStep

Represents a pay range within the pay band associated with a pay grade. Pay steps enable pay raises within the pay band. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PayGradeStep in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`HourlyBasicRate`|Hourly Basic Rate|currency| | |18|0|
|`HourlyOvertimeRate`|Hourly Overtime Rate|currency| | |18|0|
|`Id`|Pay Grade Step ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumAnnualSalary`|Maximum Annual Salary|currency| | |18|0|
|`MinimumAnnualSalary`|Minimum Annual Salary|currency| | |18|0|
|`Name`|Name|string| |255| | |
|`PayGradeId`|Pay Grade ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PayGradeStepHistory

History for tracked fields of PayGradeStep.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Pay Grade Step History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PayGradeStepId`|Pay Grade Step ID|reference| |18| | |

