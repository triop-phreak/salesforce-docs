---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50efcea69512ffbe9586efeb01682e64ae31fb42f0e90222d9ac38c36d72a262
title: UserPackageLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userpackagelicense.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userpackagelicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e01a0f2e73906b161cf4d1e2daa2c86d72488d473ed88f5a06940ace77d2faa5
products:
  - Salesforce Platform
---

# UserPackageLicense

Represents a license for an installed managed package, assigned to a specific user. This object is available in API version 31.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserPackageLicense](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userpackagelicense.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|User Package License ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PackageLicenseId`|Package License ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|Assigned User ID|reference| |18| | |

