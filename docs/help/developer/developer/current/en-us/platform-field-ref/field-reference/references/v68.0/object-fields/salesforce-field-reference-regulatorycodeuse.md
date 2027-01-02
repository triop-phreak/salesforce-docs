---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12c46efa95c3b4608e10fef2e4da048ac0e2d956c8e5c6107f89ca3d81faffc9
title: RegulatoryCodeUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-regulatorycodeuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-regulatorycodeuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8ea1c86c17f3fe74d2908ef2f50cc58cf3d4eb665e4af8f8adb5b64a4ea3916
products:
  - Salesforce Platform
---

# RegulatoryCodeUse

Represents a junction between a set of assessment questions and the regulatory code associated with them. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RegulatoryCodeUse in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Regulatory Code Use ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ReferenceObjectId`|Assessment Question Version ID|reference| |18| | |
|`RegulatoryCodeId`|Regulatory Code ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

