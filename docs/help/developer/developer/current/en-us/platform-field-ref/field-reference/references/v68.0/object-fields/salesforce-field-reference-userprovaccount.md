---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af3122ad1d556da3072dfade20160112bae11756096c210c217ef238f5dea999
title: UserProvAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userprovaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userprovaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce0a00768f3a51e641ed92bd21c2eb068d87440eed8fdcf82380b8596134849e
products:
  - Salesforce Platform
---

# UserProvAccount

Represents information that links a Salesforce user account with an account in a third-party (target) system, such as Google, for users of connected apps with Salesforce user provisioning enabled. This object is available in API version 33.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserProvAccount](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userprovaccount.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConnectedAppId`|Connected App ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeletedDate`|Deleted Date|datetime| | | | |
|`ExternalEmail`|External Email|string| |150| | |
|`ExternalFirstName`|External First Name|string| |150| | |
|`ExternalLastName`|External Last Name|string| |150| | |
|`ExternalUserId`|External User Id|string| |150| | |
|`ExternalUsername`|External Username|string| |150| | |
|`Id`|User Provisioning Account ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsKnownLink`|Manual Override|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkState`|Link State|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`SalesforceUserId`|User ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

