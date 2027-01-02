---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 545b7d5d7f6866938cbbb3c74ea79ffeed8c639f63ee3085ef19ef69c7f33f5a
title: RecordTypeLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recordtypelocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recordtypelocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dc75532499564cf3810520459e37cc088b468a8bd800fef7898247027f00fab
products:
  - Salesforce Platform
---

# RecordTypeLocalization

Represents the translated value of a label for a record type when the Translation Workbench is enabled for your organization.

For more information, see RecordTypeLocalization in the *Object Reference for the Salesforce Platform*.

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

