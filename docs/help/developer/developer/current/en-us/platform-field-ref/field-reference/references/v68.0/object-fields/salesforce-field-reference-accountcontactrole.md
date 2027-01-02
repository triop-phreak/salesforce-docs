---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24b2c538bc17bcb1112d28245421fdd16b556b7286b5393436e394bc7b6f4e72
title: AccountContactRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountcontactrole.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountcontactrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec720c518119501212aeeafbd9c1ab27b662b075cb1389f6010eafe1f147c03c
products:
  - Salesforce Platform
---

# AccountContactRole

Represents the role that a Contact plays on an Account.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AccountContactRole](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountcontactrole.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Contact Role ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Primary|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Role`|Role|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

