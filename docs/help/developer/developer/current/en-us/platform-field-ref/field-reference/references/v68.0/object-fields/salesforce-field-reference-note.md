---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82c138e3855af7ec36e4b9cb7a167177d80836bdf212c471ca2915c4ad86dce8
title: Note
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-note.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-note.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4a993e1f2dee88b38006dfb1cbcaca8b27a5c9552d067f5f8a01891fc7b0e41
products:
  - Salesforce Platform
---

# Note

Represents a note, which is text associated with a custom object or a standard object, such as a Contact, Contract, or Opportunity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Note](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_note.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Body`|Body|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Note ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrivate`|Private|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |80| | |

