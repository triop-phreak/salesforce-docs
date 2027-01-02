---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f16179b50826636c5a32463898d5f863cbe3e3b5c7867042163128530e5f0a6
title: UserAppMenuItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userappmenuitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userappmenuitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55575d97420ee16e35962e066dfd89a0fab9474a41a3e4026ea83b293243bde1
products:
  - Salesforce Platform
---

# UserAppMenuItem

Represents the organization-wide settings for items in the app menu or App Launcher that the requesting user has access to in Setup. This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserAppMenuItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userappmenuitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppMenuItemId`|AppMenuItem ID|string| |255| | |
|`ApplicationId`|Application ID|reference| |18| | |
|`Description`|Description|string| |250| | |
|`IconUrl`|Icon URL|url| |255| | |
|`Id`|Application ID|id| |18| | |
|`InfoUrl`|Info URL|url| |255| | |
|`IsUsingAdminAuthorization`|IsUsingAdminAuthorization|boolean| | | | |
|`IsVisible`|Is Visible|boolean| | | | |
|`Label`|Name|string| |80| | |
|`LogoUrl`|Logo Image URL|url| |255| | |
|`MobileStartUrl`|Mobile Start URL|url| |255| | |
|`Name`|Developer Name|string| |250| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StartUrl`|Start URL|url| |255| | |
|`Type`|App Type|picklist| |255| | |
|`UserSortOrder`|User Sort Order|int|9| | | |

