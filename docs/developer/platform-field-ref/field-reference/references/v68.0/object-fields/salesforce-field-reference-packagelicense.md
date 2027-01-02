---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 800a319057ab70eac28486a25ea0392e2a68da38ae3fd7c5306d9a5de428f714
title: PackageLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-packagelicense.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-packagelicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9b7069984cf6de2ed641cc3e97b6ec48c149a6be51f58a445237caaeae2ca14
products:
  - Salesforce Platform
---

# PackageLicense

Represents a license for an installed managed package. This object is available in API version 31.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PackageLicense](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_packagelicense.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllowedLicenses`|Allowed Licenses|int|9| | | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`Id`|Package License ID|id| |18| | |
|`IsAvailableForIntegrations`|Enabled for Platform Integrations|boolean| | | | |
|`IsProvisioned`|Is Provisioned|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NamespacePrefix`|Namespace Prefix|string| |40| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsedLicenses`|Used Licenses|int|9| | | |

