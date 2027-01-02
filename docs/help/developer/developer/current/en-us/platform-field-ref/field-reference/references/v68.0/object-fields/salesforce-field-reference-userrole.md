---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a074c54b7b8b7cab43a66d803260d61fa5293a7a6abf1c19cbc47933a5129a18
title: UserRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userrole.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c7c2abfe411af02a6521e84a9eb036b90fd6d957f042c0a0ecd4155e618722a
products:
  - Salesforce Platform
---

# UserRole

Represents a user role in your organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserRole](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userrole.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CaseAccessForAccountOwner`|Case Access Level for Account Owner|picklist| |40| | |
|`ContactAccessForAccountOwner`|Contact Access Level for Account Owner|picklist| |40| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`ForecastUserId`|User ID|reference| |18| | |
|`Id`|Role ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MayForecastManagerShare`|May Forecast Manager Share|boolean| | | | |
|`Name`|Name|string| |80| | |
|`OpportunityAccessForAccountOwner`|Opportunity Access Level for Account Owner|picklist| |40| | |
|`ParentRoleId`|Parent Role ID|reference| |18| | |
|`PortalAccountId`|Account ID|reference| |18| | |
|`PortalAccountOwnerId`|User ID|reference| |18| | |
|`PortalRole`|Portal Role|picklist| |40| | |
|`PortalType`|Portal Type|picklist| |40| | |
|`RollupDescription`|Description|string| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

