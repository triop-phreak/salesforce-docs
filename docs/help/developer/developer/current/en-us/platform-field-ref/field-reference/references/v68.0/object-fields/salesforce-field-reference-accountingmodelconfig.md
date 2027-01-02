---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77b8009f5fe4c7bba5da5d52594d1742ab3b38d144a798462ce023c33a68e8f7
title: AccountingModelConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountingmodelconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountingmodelconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93b65c93efdabc623c1b1cd521a903b1716cd1b555a08907e4d256dbc72e355d
products:
  - Salesforce Platform
---

# AccountingModelConfig

Represents settings for the accounting models used with Accounting Subledger. Accounting models are based on accounting sets, which include details about what accounting data is used and how. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AccountingModelConfig in the *Accounting Subledger Developer Guide* and *Public Sector Solutions Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountingType`|Accounting Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultAccrualAccountCode`|Default Accrual Account Code|string| |255| | |
|`DefaultWriteOffAccountCode`|Default Write Off Account Code|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`EarliestCreatedDate`|Earliest Created Date|datetime| | | | |
|`ExpectedCashFlowGrouping`|Expected Cash Flow Grouping|picklist| |255| | |
|`FinanceBook`|Finance Book|string| |255| | |
|`FullName`|Full Name|string| |80| | |
|`Id`|Accounting Model Config ID|id| |18| | |
|`InternalMappingDetails`|Internal Mapping Details|textarea| |32000| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGroupedByFundAccount`|Is Grouped by Fund Account|boolean| | | | |
|`IsUsed`|Is Used|boolean| | | | |
|`JobFilterCriteria`|Job Filter Criteria|textarea| |32000| | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PaidCashFlowGrouping`|Paid Cash Flow Grouping|picklist| |255| | |
|`RecordTypeFilter`|Record Type Filter|textarea| |32000| | |
|`RunOrder`|Run Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

