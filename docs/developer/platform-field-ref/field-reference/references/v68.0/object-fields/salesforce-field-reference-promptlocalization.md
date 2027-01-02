---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50b4dccdd3a2a5d52e70d68180111ed0a2c1b55da1faccd9f26e1af7d411cc05
title: PromptLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promptlocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promptlocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2833538c37d723cbebe3dd71a06f7041062d315010351ebe09b865925c42fa2
products:
  - Salesforce Platform
---

# PromptLocalization

Represents the translated value of a label for record details about in-app guidance when the Translation Workbench is enabled for your org.

For more information, see PromptLocalization in the *Object Reference for the Salesforce Platform*.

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

