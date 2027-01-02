---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48f27b7a74972c6279ec56d336d4dc4a279d7ca93684606d8219432a317ab4df
title: CallCenter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-callcenter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-callcenter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15ed36ddc6d106d25c868b9ef5b41501ab29461878695d509ae49026195d58ce
products:
  - Salesforce Platform
---

# CallCenter

Represents a call center, which is a logical representation of a single computer-telephony integration (CTI) system instance in an organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CallCenter](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_callcenter.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdapterUrl`|CTI Adapter URL|string| |2000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomSettings`|Custom Settings|string| |3000| | |
|`Id`|Call Center ID|id| |18| | |
|`InternalName`|Internal Name|string| |240| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Version`|Version|double| | |18|3|

