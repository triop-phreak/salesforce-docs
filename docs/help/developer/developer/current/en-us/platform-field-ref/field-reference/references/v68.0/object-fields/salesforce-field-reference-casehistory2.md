---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c3178cc2d327ae2f84ce548395ea048691c8566eefbbccf4a36b2907f8a8326
title: CaseHistory2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casehistory2.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casehistory2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad8754818f8cf97bb104b469bef7ead3d680c1bfe94da760e036fd57fa4fbca7
products:
  - Salesforce Platform
---

# CaseHistory2

Represents historical information about owner and status changes that have been made to the associated Case. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseHistory2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casehistory2.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseId`|Case ID|reference| |18| | |
|`Id`|Case History2 ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreviousUpdate`|Previous Update|datetime| | | | |
|`Status`|Status|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

