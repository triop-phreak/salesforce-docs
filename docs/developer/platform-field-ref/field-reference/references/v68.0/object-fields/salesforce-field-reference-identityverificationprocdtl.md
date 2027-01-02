---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 483fe5f5a3eaff72012e001021ef17e20d67a1461e18ef97576ea45cd0a43cfb
title: IdentityVerificationProcDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-identityverificationprocdtl.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-identityverificationprocdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02d9b1be738985ffe5ac310c10d56d125abc3fc5a1efa59cd057888078ab7dd3
products:
  - Salesforce Platform
---

# IdentityVerificationProcDtl

Used to configure the search function as well as the minimum number of verifiers for the identity verification process. Available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IdentityVerificationProcDtl in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSourceType`|Data Source Type|picklist| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`DisplayRecordFieldName`|Display Record Field Name|string| |30| | |
|`Id`|Identity Verification Process Detail ID|id| |18| | |
|`IdentityVerificationProcDefId`|Identity Verification Process Definition ID|reference| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkedIdVerfProcessDetId`|Identity Verification Process Detail ID|reference| |18| | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ObjectName`|Object Name|string| |80| | |
|`OptionalVerifiersMinVerfCount`|Optional Verifiers Minimum Verification Count|int|9| | | |
|`SearchFilter`|Search Filter|string| |255| | |
|`SearchRecordUniqueIdField`|Search Record Unique ID Field|string| |255| | |
|`SearchResultSortBy`|Search Result Sort By|string| |255| | |
|`SearchSequenceNumber`|Search Sequence Number|int|9| | | |
|`SearchType`|Search Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

