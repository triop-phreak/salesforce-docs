---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63ed741e33119b1fc71e7062dae6f744752342549a72786b4552cb72ea688525
title: InteractionSumDiscussedAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-interactionsumdiscussedaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-interactionsumdiscussedaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f2a270dde27ee06d4579276d53eda5cbfbe90bc8cbb755d00afa0d4187dd312
products:
  - Salesforce Platform
---

# InteractionSumDiscussedAccount

Represents information about the companies discussed in an interaction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InteractionSumDiscussedAccount in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Comment`|Comment|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiscussedAccountId`|Account ID|reference| |18| | |
|`Id`|Interaction Summary Participant ID|id| |18| | |
|`InteractionSummaryId`|Interaction Summary ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InteractionSumDiscussedAccountHistory

History for tracked fields of InteractionSumDiscussedAccount.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Interaction Summary Discussed Account History ID|id| |18| | |
|`InteractionSumDiscussedAccountId`|Interaction Summary Participant ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

