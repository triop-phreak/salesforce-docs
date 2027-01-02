---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1ab5d0f65f22a433ea39cca6ef61ede196282bb543ead1a7bcd9bdefb7d13b9
title: Prompt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-prompt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-prompt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5203f0cbf2de54de516d5e5ad6eb252e57f0d949c0f7821bdc3c9471f1cb7df6
products:
  - Salesforce Platform
---

# Prompt

Represents record details about an in-app guidance prompt or walkthrough. Available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Prompt](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_prompt.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Prompt ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Prompt Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

