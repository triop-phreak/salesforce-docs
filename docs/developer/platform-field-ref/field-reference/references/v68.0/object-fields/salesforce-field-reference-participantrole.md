---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4833c06ac200b3ba1c843bbbaee7c7a5b5fd6bc92db7ccb7a88e4c74cb8633cb
title: ParticipantRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-participantrole.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-participantrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e6c950c9b86ebd6707087c75924aa335cb80eee6eadbc0ba65d827841f267bf
products:
  - Salesforce Platform
---

# ParticipantRole

Represents details such as the name and associated default access level for a role that a participant can have in the context of a parent record. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ParticipantRole in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultAccessLevel`|Default Access Level|picklist| |255| | |
|`DeveloperName`|API Name|string| |80| | |
|`Id`|Participant Role ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Participant Role Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ParentObject`|Parent Object|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

