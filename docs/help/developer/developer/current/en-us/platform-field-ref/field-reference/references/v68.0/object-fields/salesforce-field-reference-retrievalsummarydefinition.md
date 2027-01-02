---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa7e240d8bc8d714824928739584749f5ce20580749fb5d7131f61475bf8ffb6
title: RetrievalSummaryDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-retrievalsummarydefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-retrievalsummarydefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18504b25e9745efdd7872c62c4195b472c3c5e888886b11114b931cd47f0b8f6
products:
  - Salesforce Platform
---

# RetrievalSummaryDefinition

Represents a table that stores the header information of a retrieval definition. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RetrievalSummaryDefinition in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Retrieval Summary Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`RootObject`|Custom Object Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

