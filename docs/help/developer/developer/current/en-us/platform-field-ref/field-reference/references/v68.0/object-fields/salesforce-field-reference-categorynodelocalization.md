---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1505ea5244a899fa34cfccf7a415e743457469a913dc50c286a042a107782ae4
title: CategoryNodeLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-categorynodelocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-categorynodelocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfeecf0a1f7dc338886c25bba1c53cf16dfb0e2cd9872692423a3d4eef49e5e1
products:
  - Salesforce Platform
---

# CategoryNodeLocalization

When the Translation Workbench is enabled for your organization, the CategoryNodeLocalization object provides the translation of the label of a solution category.

For more information, see CategoryNodeLocalization in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CategoryNodeId`|Category Node ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Category Node Localization ID|id| |18| | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Translation Text|string| |1000| | |

