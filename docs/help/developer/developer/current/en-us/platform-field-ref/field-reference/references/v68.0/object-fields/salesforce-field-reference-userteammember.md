---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b50ee73a2965a417c5b0bb77f6dd396c922b2fb48a67984a53eb9ce4ee20d09b
title: UserTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userteammember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08acb946024f4135b4899a1289f18d074b6eb6533ea33dacae4de2195042e00d
products:
  - Salesforce Platform
---

# UserTeamMember

Represents a single User on the default opportunity team of another User.

For more information, see UserTeamMember in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|User Team Member ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OpportunityAccessLevel`|Opportunity Access|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TeamMemberRole`|Team Role|picklist| |255| | |
|`UserId`|User ID|reference| |18| | |

