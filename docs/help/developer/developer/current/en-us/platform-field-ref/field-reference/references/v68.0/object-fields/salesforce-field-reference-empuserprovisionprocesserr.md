---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae76e215aba284f749ed4d77d62aabafc26caed73251aceac87eb737caa04da4
title: EmpUserProvisionProcessErr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-empuserprovisionprocesserr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-empuserprovisionprocesserr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d71fc8c64ea0821c81d46bd0769fe1440b12b25db121fcb4241c8bfa06d0bc7
products:
  - Salesforce Platform
---

# EmpUserProvisionProcessErr

Represents an employee-user provisioning process error. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmpUserProvisionProcessErr](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_empuserprovisionprocesserr.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ErrorCode`|Error Code|string| |32| | |
|`ErrorMessage`|Error Message|string| |255| | |
|`Id`|Employee User Provisioning Process Error ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Process Item Number|string| |255| | |
|`ProvisioningProcessId`|Employee User Provisioning Process ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

