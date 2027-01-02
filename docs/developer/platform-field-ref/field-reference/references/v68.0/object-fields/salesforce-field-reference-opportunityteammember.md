---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eefce317cee9eb01515d4282b8e1a4a1e91cba3c1278f29b8569f3886bef265
title: OpportunityTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunityteammember.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunityteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: effd797ba46a8bc97d6a7db7a0bd0c4036b3468fc786489f9f27b71e0ae43a67
products:
  - Salesforce Platform
---

# OpportunityTeamMember

Represents a User on the opportunity team of an Opportunity.

For more information, see OpportunityTeamMember in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Opportunity Team Member ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Opportunity Team Member Name|string| |361| | |
|`OpportunityAccessLevel`|Opportunity Access|picklist| |40| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`PhotoUrl`|Url for thumbnail sized photo|url| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TeamMemberRole`|Team Role|picklist| |255| | |
|`Title`|Title|string| |80| | |
|`UserId`|User ID|reference| |18| | |

