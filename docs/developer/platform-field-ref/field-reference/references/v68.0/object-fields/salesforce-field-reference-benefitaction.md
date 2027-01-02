---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5a207fa9542831708ce733e37ed3c69f675fb6307606c27f0c79afc0b39e18d
title: BenefitAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefitaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefitaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b0df90abea8c32a712e1fcb0a17467118c44ab20fe6b434515f1dbded65efaa
products:
  - Salesforce Platform
---

# BenefitAction

Represents details of an action that can be triggered for a benefit.

For more information, see BenefitAction in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`FlowDefinition`|Interaction Definition ID|picklist| |255| | |
|`FlowInstance`|Flow Instance|string| |80| | |
|`Id`|Benefit Action ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsBenefitExpirationAllowed`|Allow Benefit Expiration|boolean| | | | |
|`IsBenefitUpdateAllowed`|Allow Benefit Update|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MemberBenefitVariableName`|Member Benefit Variable Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ProcessType`|Process Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

