---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4167cf2dcd19f9e7018a643fefe0451d0f1701f7c4f340974c616bc1cc47f9a2
title: Domain
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-domain.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-domain.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 249b61a95d2db5a89fc460794dfc7bb7c454de42998304527ade5135aa7b410d
products:
  - Salesforce Platform
---

# Domain

Read-only object that represents a custom Web address assigned to a site in your organization. This object is available in API version 26.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Domain](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_domain.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CnameTarget`|CNAME Target|string| |765| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Domain`|Domain Name|string| |765| | |
|`DomainType`|Domain Type|picklist| |40| | |
|`HttpsOption`|Current Domain Configuration Option|picklist| |40| | |
|`Id`|Domain ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OptionsHstsPreload`|Allow Strict Transport Security preloading|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

