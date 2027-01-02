---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe3f927b2c4d32121ca3390cc66a6a7b443f1561a73b7c79086a088020ae8e1e
title: FinancialGoalParty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-financialgoalparty.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-financialgoalparty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f68fa2bae25bc294a0d1d4a3b72d6077233bcc668e9d5ffa057cc3b4610aaf3c
products:
  - Salesforce Platform
---

# FinancialGoalParty

Represents a junction between the financial goal and the person account. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FinancialGoalParty in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FinancialGoalId`|Financial Goal ID|reference| |18| | |
|`Id`|Financial Goal Party ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

