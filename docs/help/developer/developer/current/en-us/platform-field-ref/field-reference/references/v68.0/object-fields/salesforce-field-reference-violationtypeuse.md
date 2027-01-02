---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 659b353bfcaf8586b6496d3330400fc7d45a428efe3d6d9eaef42ee0bd7112a0
title: ViolationTypeUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-violationtypeuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-violationtypeuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb167a8f2566f17915ab5689c467f50765623d76b2cff125ac9c1c059f6cc873
products:
  - Salesforce Platform
---

# ViolationTypeUse

Represents a junction between a set of assessment questions and the violation type associated with them. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ViolationTypeUse in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Violation Type Use ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ReferenceObjectId`|Assessment Question Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ViolationTypeId`|Violation Type ID|reference| |18| | |

