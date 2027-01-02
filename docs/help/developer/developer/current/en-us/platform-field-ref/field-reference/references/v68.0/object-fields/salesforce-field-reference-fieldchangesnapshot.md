---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b01b8e916edea1fb8bd1d3afeb42cf0e4c71606a9d4df2d359761501987ccff
title: FieldChangeSnapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fieldchangesnapshot.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fieldchangesnapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68deffcd3761d03770dc0ed4e5a06af576738f52a0931cc0c41b1b05fd6e89be
products:
  - Salesforce Platform
---

# FieldChangeSnapshot

Use this virtual object to learn which opportunities' close dates changed during the specified time period. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FieldChangeSnapshot](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fieldchangesnapshot.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CurrentValueDateOnly`|Current Value Date Only|date| | | | |
|`FieldName`|Field Name|string| |255| | |
|`Id`|Field Change Snapshot ID|id| |18| | |
|`ParentId`|Opportunity ID|reference| |18| | |
|`ValidFrom`|From|datetime| | | | |
|`ValidTo`|To|datetime| | | | |

