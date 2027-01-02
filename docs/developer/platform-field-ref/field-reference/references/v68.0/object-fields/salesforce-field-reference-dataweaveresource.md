---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baa1b73eaaff53ee0a1dee7d58a69dcbc3f0d6149605e8ba396787648480fe9b
title: DataWeaveResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataweaveresource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataweaveresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6abc3ca047b5099dadd2d3b7694106b824d91e31381e0604792e6aaadd35936
products:
  - Salesforce Platform
---

# DataWeaveResource

Represents the DataWeaveScriptResource class that is generated for all DataWeave scripts. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DataWeaveResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_dataweaveresource.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiVersion`|API Version|double| | |18|1|
|`BodyLength`|Body Length|int|9| | | |
|`ContentType`|Content Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|DataWeave Resource ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsGlobal`|Is Global|boolean| | | | |
|`IsProtected`|Protected Component|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

