---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdbe7706525410475e0853c78181e15a9f43b2982a85c8a56f02adffbadd32cb
title: InteractionRelatedAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-interactionrelatedaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-interactionrelatedaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41814017571d0bb3da7e7030ce4641407ee78d5721e94c8535d32a570bc95da1
products:
  - Salesforce Platform
---

# InteractionRelatedAccount

Represents a junction between an interaction and account that's related to that interaction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InteractionRelatedAccount in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AccountRole`|Related Account Role|picklist| |40| | |
|`Comment`|Comment|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Interaction Related Account ID|id| |18| | |
|`InteractionId`|Interaction ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InteractionRelatedAccountHistory

History for tracked fields of InteractionRelatedAccount.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Interaction Related Account History ID|id| |18| | |
|`InteractionRelatedAccountId`|Interaction Related Account ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

