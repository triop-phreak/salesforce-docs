---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82f2e69f004cabc498642c44f0337543dd4f8d7d4fdeeb1211b0fee62ec22a56
title: PayGradeStepLocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paygradesteplocation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paygradesteplocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4254100ae8118bafb3984522b26d728c9a469797a9ff957f951a839be0398421
products:
  - Salesforce Platform
---

# PayGradeStepLocation

Represents a junction between a pay grade step and a location. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PayGradeStepLocation in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`HourlyBasicRate`|Hourly Basic Rate|currency| | |18|0|
|`HourlyOvertimeRate`|Hourly Overtime Rate|currency| | |18|0|
|`Id`|Pay Grade Step Location ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`MaximumAnnualSalary`|Maximum Annual Salary|currency| | |18|0|
|`MinimumAnnualSalary`|Minimum Annual Salary|currency| | |18|0|
|`Name`|Name|string| |255| | |
|`PayGradeStepId`|Pay Grade Step ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PayGradeStepLocationHistory

History for tracked fields of PayGradeStepLocation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Pay Grade Step Location History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PayGradeStepLocationId`|Pay Grade Step Location ID|reference| |18| | |

