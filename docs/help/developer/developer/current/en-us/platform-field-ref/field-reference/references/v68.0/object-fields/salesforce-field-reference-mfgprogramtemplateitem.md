---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d912b8b67152527137897a4b2395647b3fda05b09f266003149d5764546dff85
title: MfgProgramTemplateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mfgprogramtemplateitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mfgprogramtemplateitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 157305d1d03516308dad0a47f66a3557944cba7c0bb58ae21afc81c9a14ec3e8
products:
  - Salesforce Platform
---

# MfgProgramTemplateItem

Represents information about the transformation type associated with a manufacturing program template.

For more information, see MfgProgramTemplateItem in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdvAccountForecastSetId`|Advanced Account Forecast Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Id`|Manufacturing Program Template Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MfgProgramTemplateId`|Manufacturing Program Template ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateItemName`|Template Item Name|string| |80| | |
|`TransformationDisplayOrder`|Transformation Display Order|int|9| | | |
|`TransformationType`|Transformation Type|picklist| |255| | |

