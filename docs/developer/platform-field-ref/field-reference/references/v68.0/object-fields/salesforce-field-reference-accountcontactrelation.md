---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7f72aa4512d64c55daf8aaee3081f422c5a0cb9803a1b2f149e8b6d296f58f9
title: AccountContactRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-accountcontactrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-accountcontactrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd1f10c481858badb34d7726ee8dc5ac564acf969676c912c58582f7ea8caf3b
products:
  - Salesforce Platform
---

# AccountContactRelation

Represents a relationship between a contact and one or more accounts.

For more information, see AccountContactRelation in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDate`|End Date|date| | | | |
|`Id`|Account Contact Relationship ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDirect`|Direct|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Roles`|Roles|multipicklist| |4099|0| |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

