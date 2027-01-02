---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10f3d4e2d9da08959eeb74cdf811836f9bf75d4f4370aadb1e462275ea65954c
title: ClauseCatgConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-clausecatgconfiguration.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-clausecatgconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d63047158245a16301337338978f8047d26d9f83f7f755d0ab9825241aae5a8
products:
  - Salesforce Platform
---

# ClauseCatgConfiguration

Represents the configuration about the clause category that can be used in a response document by the user.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ClauseCatgConfiguration in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Clause Category Configuration ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Category Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |

