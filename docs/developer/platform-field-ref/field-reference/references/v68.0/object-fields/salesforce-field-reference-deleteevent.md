---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30479640fd135e1dc58a65280ccb832d24095469506da3e470f5666d47d25c90
title: DeleteEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-deleteevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-deleteevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48ff4545e9cee988046f97a509feba2f8ad1419908f55537bee2dae9e60b1423
products:
  - Salesforce Platform
---

# DeleteEvent

Represents a record that has been soft deleted. Search on this object was available in API version 48.0, then removed in API version 50.0.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DeleteEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_deleteevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`DeletedById`|Owner ID|reference| |18| | |
|`DeletedDate`|Deleted Date|datetime| | | | |
|`Id`|Delete Event ID|id| |18| | |
|`Record`|Record ID|string| |18| | |
|`RecordName`|Record Name|string| |255| | |
|`SobjectName`|Type|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

