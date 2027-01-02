---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84238c58b66a26872d059c1b0b028f4b69771f06f91f7965749c792229e3aa4d
title: DisclosureDefinitionVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-disclosuredefinitionversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-disclosuredefinitionversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5ce00539b7e88f4eeba49008b3d8ba4fbbbab2c5d8255780eebcefbd19414c4
products:
  - Salesforce Platform
---

# DisclosureDefinitionVersion

Represents the version information about the disclosure definition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DisclosureDefinitionVersion in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthoringMode`|Authoring Mode|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32768| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DisclosureDefinitionId`|Disclosure Definition ID|reference| |18| | |
|`DocumentTemplateGlobalKey`|Document Template Global Key|string| |255| | |
|`Id`|Disclosure Definition Version ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsCurrentVersion`|Current Version|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OmniScriptCnfgApiName`|OmniScript Configuration API Name|string| |80| | |
|`OmniScriptConfiguration`|OmniScript Configuration|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VersionNumber`|Version Number|string| |80| | |

