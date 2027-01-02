---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a74b048fc3a8c5bec90a450e43aa5e3ec187f396320a9b64e1515858884787a4
title: FldSvcObjChgDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fldsvcobjchgdtl.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fldsvcobjchgdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae08ad02bf78a3f8fbe3b84d12640db3e66c702bf873ae21d8baff6548a2a734
products:
  - Salesforce Platform
---

# FldSvcObjChgDtl

Represents the details of a change made to one of a service appointment’s tracked fields. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FldSvcObjChgDtl](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fldsvcobjchgdtl.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FieldChangedName`|Field Changed Name|string| |40| | |
|`FieldChangedValue`|Field Changed Value|string| |1000| | |
|`FldSvcObjChgId`|Field Service Object Change ID|reference| |18| | |
|`Id`|Field Service Object Change Detail ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

