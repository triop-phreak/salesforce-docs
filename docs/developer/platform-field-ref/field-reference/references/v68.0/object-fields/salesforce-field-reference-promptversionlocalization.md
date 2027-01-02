---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1db151e059e8c32e25c10ab307a3231cb08b662a9c7f8f886cd463fdddd278f
title: PromptVersionLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promptversionlocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promptversionlocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4b42fb71d9de0a6f7464fae309c1164c9ff393954bfea360827e9fa4ccb7156
products:
  - Salesforce Platform
---

# PromptVersionLocalization

Represents the translated value of a label for-app guidance when the Translation Workbench is enabled for your org.

For more information, see PromptVersionLocalization in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Translation ID|id| |18| | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Translation Text|textarea| |32000| | |

