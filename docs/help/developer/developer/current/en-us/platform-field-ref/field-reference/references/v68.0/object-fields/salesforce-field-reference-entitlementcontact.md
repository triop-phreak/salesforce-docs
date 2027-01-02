---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0f3ba7b19c1777752f89e092e298749c46845995aa28af491ed1de90582dcde
title: EntitlementContact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-entitlementcontact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-entitlementcontact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33c2c363fd8a52c3344748c61946057b7426acde5e91a771bb8451f4281abb19
products:
  - Salesforce Platform
---

# EntitlementContact

Represents a Contact eligible to receive customer support via an Entitlement. This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EntitlementContact](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitlementcontact.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EntitlementId`|Entitlement ID|reference| |18| | |
|`Id`|Entitlement Contact ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Entitlement Contact|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

