---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf753af829ffb5a0f43f4d68cd17d8f5755defb4ff56790c0d37e1993f5aa28c
title: PushTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pushtopic.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pushtopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d44c7d9dfa04daa95900a749214538a7df21618a2f6f90aab052a915370db97a
products:
  - Salesforce Platform
---

# PushTopic

Represents a query that is the basis for notifying Streaming API clients of changes to records in an org. This object is available in API version 21.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PushTopic](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pushtopic.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiVersion`|API Version|double| | |18|1|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |400| | |
|`Id`|Push Topic ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Topic Name|string| |25| | |
|`NotifyForFields`|Notify For Fields|picklist| |40| | |
|`NotifyForOperationCreate`|Create|boolean| | | | |
|`NotifyForOperationDelete`|Delete|boolean| | | | |
|`NotifyForOperationUndelete`|Undelete|boolean| | | | |
|`NotifyForOperationUpdate`|Update|boolean| | | | |
|`NotifyForOperations`|Notify For Operations|picklist| |40| | |
|`Query`|SOQL Query|string| |1300| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

