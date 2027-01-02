---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b57d18b276d040f5d54e62a92a29e6c8722c8760276c97f10c8531ad05f88b60
title: UserProvAccountStaging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userprovaccountstaging.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userprovaccountstaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecf86423b9ea9d6367f108ef049a3ac790bebe0c8b30db78e6274320f09f507b
products:
  - Salesforce Platform
---

# UserProvAccountStaging

Temporarily stores user account information while a user completes the User Provisioning Wizard. This information that is stored in the UserProvAccount object when you click the button to collect and analyze accounts on the target system.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserProvAccountStaging](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userprovaccountstaging.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConnectedAppId`|Connected App ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalEmail`|External Email|string| |150| | |
|`ExternalFirstName`|External First Name|string| |150| | |
|`ExternalLastName`|External Last Name|string| |150| | |
|`ExternalUserId`|External User Id|string| |150| | |
|`ExternalUsername`|External Username|string| |150| | |
|`Id`|User Provisioning Account Staging ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkState`|Link State|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`SalesforceUserId`|User ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

