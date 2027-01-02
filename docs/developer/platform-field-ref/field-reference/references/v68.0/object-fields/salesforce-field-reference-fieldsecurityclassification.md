---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2ddb7844aa5d4629a1427a6f1b7ea2140ca3ce129b406059800a0cfd9665bef
title: FieldSecurityClassification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fieldsecurityclassification.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fieldsecurityclassification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0a0582736c3ae0e1575d64a8ff3722cf7a5c5f96c31afe0214035bf17c2c9da
products:
  - Salesforce Platform
---

# FieldSecurityClassification

Represents a field’s data sensitivity value selected from the SecurityClassification picklist. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FieldSecurityClassification](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fieldsecurityclassification.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|Field Security Classification ID|id| |18| | |
|`IsHighRiskLevel`|High-Risk Level|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Master Label|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

