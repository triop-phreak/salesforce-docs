---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c38d7e27e961ffc976f4d7d82b5847d4b5dc9c9eca977d3ffc32fd45bf3fdf2
title: DisclosureType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-disclosuretype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-disclosuretype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28ede39fd335888fb18f80da54add8d69466caf3e1ff4c576e4a2bfa41ffd6a3
products:
  - Salesforce Platform
---

# DisclosureType

Represents the types of disclosures that are done by an individual or an organization and the associated metadata.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DisclosureType in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32768| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DisclosureBodyLogoId`|Static Resource ID|reference| |18| | |
|`DisclosureBodyUrl`|Disclosure Body URL|url| |255| | |
|`DisclosureCategory`|Clause Category Configuration ID|picklist| |255| | |
|`Id`|Disclosure Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

