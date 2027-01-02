---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f4aba457ba615b6853c34c7144059d552e1974b82fb579ab2ea32faa2b29a0c
title: AccountingFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountingfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountingfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48a057d333aa147101119116f81fb8bf5018421a3cf17cb3be03496773983207
products:
  - Salesforce Platform
---

# AccountingFieldMapping

Represents the custom field mappings used to populate transaction journal records with other Salesforce data. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AccountingFieldMapping in the *Accounting Subledger Developer Guide* and *Public Sector Solutions Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountingModelConfigId`|ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Accounting Field Mapping ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsForAllocationType`|Is for Allocation Type|boolean| | | | |
|`IsForPaymentType`|Is for Payment Type|boolean| | | | |
|`IsForTransactionType`|Is for Transaction Type|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MappingBehavior`|Mapping Behavior|picklist| |255| | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SourceField`|Custom Field Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetField`|Custom Field Definition ID|picklist| |255| | |

