---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64d46b9d7891f2a21d8d11558de3ace509f5eb30ee055f604c64ab9f28635475
title: PrivacyObjectSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-privacyobjectsession.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-privacyobjectsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15234f131cf146b790d159d5b56082d4dfc9a9311f586913d630152176170599
products:
  - Salesforce Platform
---

# PrivacyObjectSession

Represents the status of each object being processed in past, ongoing, and scheduled policy jobs in Privacy Center. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PrivacyObjectSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_privacyobjectsession.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrentEntity`|Current Entity|string| |128| | |
|`Id`|Privacy Object Session ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ObjectFailureLog`|Object Failure Log|textarea| |32000| | |
|`ObjectStatus`|Object Status|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PolicyNode`|Policy Node|string| |128| | |
|`Position`|Position|int|9| | | |
|`PrivacyJobSessionObjectId`|Privacy Job Session ID|reference| |18| | |
|`ProcessType`|Process Type|picklist| |255| | |
|`ProcessedFailures`|Processed Failures|int|9| | | |
|`ProcessedSuccesses`|Processed Successes|int|9| | | |
|`ProcessedTotal`|Processed Total|int|9| | | |
|`Processor`|Processor|string| |128| | |
|`Queue`|Queue|string| |128| | |
|`QueueLength`|Queue Length|int|9| | | |
|`RecordsAffected`|Records Affected|int|9| | | |
|`Retry`|Retry|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TraversalEndTime`|Traversal End Time|datetime| | | | |
|`TraversalStartTime`|Traversal Start Time|datetime| | | | |
|`UniqueConstraint`|Unique Constraint|string| |128| | |

## PrivacyObjectSessionShare

Sharing for PrivacyObjectSession.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

