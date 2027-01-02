---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b90b675b6fa518bc1023bf39f4e644aacc5ceb9cc602cc0bd8f1e38244264df
title: CallDisposition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-calldisposition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-calldisposition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 733edd50231ce6b69c1395c4e9882f85ad11d8a04109e405e7589c1a5937ad01
products:
  - Salesforce Platform
---

# CallDisposition

Represents a call result value that sales reps select when logging a call. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CallDisposition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_calldisposition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Disposition`|Disposition|string| |255| | |
|`DispositionCategoryId`|CallDispositionCategory ID|reference| |18| | |
|`Id`|CallDisposition Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

