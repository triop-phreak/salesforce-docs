---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c07b7990df46fcff70e1025f798e25aaa6897fe87dfc7ea9ee16638e4efa247
title: EmpUserProvisioningProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-empuserprovisioningprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-empuserprovisioningprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebeaa62f3f4db6a7e9b757bbd2e07e858f143ee03888cf4515d762cd61da2c93
products:
  - Salesforce Platform
---

# EmpUserProvisioningProcess

Represents an employee-user provisioning process. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmpUserProvisioningProcess](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_empuserprovisioningprocess.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndTime`|End Time|datetime| | | | |
|`ErrorRecordCount`|Error|int|9| | | |
|`Id`|Employee User Provisioning Process ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Process Number|string| |255| | |
|`ProcessStatus`|Status|picklist| |255| | |
|`StartTime`|Start Time|datetime| | | | |
|`SuccessRecordCount`|Success|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalRecordCount`|Total|int|9| | | |

