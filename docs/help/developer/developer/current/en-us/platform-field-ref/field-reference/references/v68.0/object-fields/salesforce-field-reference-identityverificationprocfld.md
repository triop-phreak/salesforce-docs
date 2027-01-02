---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95db47b419a64301e7b42060a70aeeef1898e5e04b7d1488fce75e1ab8c17b3
title: IdentityVerificationProcFld
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-identityverificationprocfld.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-identityverificationprocfld.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72fe774cf0f88bdfefc6387e6f2d4c34a6115d50a72dd9848fe9a7a00d1d7e1e
products:
  - Salesforce Platform
---

# IdentityVerificationProcFld

Used to configure the questions or criteria for verifying the identity of a caller. Available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IdentityVerificationProcFld in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomFieldLabel`|Custom Field Label|string| |255| | |
|`DataSourceType`|Data Source Type|picklist| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`FieldDataType`|Field Data Type|picklist| |255| | |
|`FieldName`|Field Name|string| |255| | |
|`FieldType`|Field Type|picklist| |255| | |
|`FieldValueFormula`|Field Value Formula|string| |255| | |
|`Id`|Identity Verification Process Field ID|id| |18| | |
|`IdentityVerificationProcDtlId`|Identity Verification Process Detail ID|reference| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsManualInput`|Manual Input|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

