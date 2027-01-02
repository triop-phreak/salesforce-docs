---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e6e216b14abac13d257ff56e721c539e60833f9b356f8ce24175090e961e697
title: CorsWhitelistEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-corswhitelistentry.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-corswhitelistentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ced7b535dd4de3eb313bbe2cf8811c92cb96e1a83f105bf003e7531bc4a05746
products:
  - Salesforce Platform
---

# CorsWhitelistEntry

Represents an entry in the cross-origin resource sharing (CORS) allowlist. Origins included in the allowlist can request REST resources from that Salesforce org.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CorsWhitelistEntry](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_corswhitelistentry.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|CORS Allowed Origin List ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UrlPattern`|Origin URL Pattern|string| |255| | |

