---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14850a0b304317d2bb32f5929f432dcf529994d39e90d00b5c489569b70d1116
title: TransactionSecurityPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-transactionsecuritypolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-transactionsecuritypolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60ed1d0fb4a00e95addc334e58dcc1105d53f5557fdd7839c6e4a8e9cd732a67
products:
  - Salesforce Platform
---

# TransactionSecurityPolicy

Represents a transaction security policy definition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TransactionSecurityPolicy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_transactionsecuritypolicy.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionConfig`|Action Configuration|textarea| |4000| | |
|`ApexPolicyId`|Class ID|reference| |18| | |
|`BlockMessage`|Block Message|string| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomEmailContent`|Custom Email Content|string| |1333| | |
|`Description`|Description|string| |1000| | |
|`DeveloperName`|Name|string| |80| | |
|`EventName`|Event Name|picklist| |255| | |
|`EventType`|Event Type|picklist| |255| | |
|`ExecutionUserId`|User ID|reference| |18| | |
|`Id`|Transaction Security Policy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ResourceName`|Resource Name|string| |100| | |
|`State`|State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Policy Type|picklist| |255| | |

