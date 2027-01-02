---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 084d81921223edc48912c0cf00eac9708aee06382bd5ceaf11e675f1d5d28d68
title: ReputationLevelLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-reputationlevellocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-reputationlevellocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 468e2a94abacbcb98b12132b1dc585fe56a5bb85721e27ec8b10c47cb997f668
products:
  - Salesforce Platform
---

# ReputationLevelLocalization

Represents the translated value of a reputation level. Reputation level localization only applies for reputation levels in Experience Cloud sites.

For more information, see ReputationLevelLocalization in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Translation ID|id| |18| | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Translation Text|textarea| |32000| | |

