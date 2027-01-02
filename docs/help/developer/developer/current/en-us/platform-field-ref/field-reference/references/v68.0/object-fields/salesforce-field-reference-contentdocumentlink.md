---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b54f0777f738d4f318df982351cb2690e9c59fdb4f3c368c8331a8123a2227e9
title: ContentDocumentLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentdocumentlink.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentdocumentlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a7be0a70d92936f0faff3d15bb942ddc89f422095370e71c67ab4aa3387d5d8
products:
  - Salesforce Platform
---

# ContentDocumentLink

Represents the link between a Salesforce CRM Content document, Salesforce file, or ContentNote and where it's shared. A file can be shared with other users, groups, records, and Salesforce CRM Content libraries. This object is available in versions 21.0 and later for Salesforce CRM Content documents and Salesforce Files.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentDocumentLink](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocumentlink.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`Id`|ContentDocumentLink ID|id| |18| | |
|`IsDeleted`|Is Deleted|boolean| | | | |
|`LinkedEntityId`|Linked Entity ID|reference| |18| | |
|`ShareType`|Share Type|picklist| |40| | |
|`SystemModstamp`|Last Modified Date|datetime| | | | |
|`Visibility`|Visibility|picklist| |40| | |

