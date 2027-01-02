---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c6680466a9f8f5e212ccac9f0fce33e42a07c5a8bb16c1888522285063a3cb2
title: OauthToken
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-oauthtoken.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-oauthtoken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a56229b19cb287099519529ba8f4f9ad89dfcbeb7052cb3f0a42077334d828f0
products:
  - Salesforce Platform
---

# OauthToken

Represents an OAuth access token for connected app authentication. Use this object to create a user interface for token management. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OauthToken](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_oauthtoken.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessToken`|Access Token|string| |255| | |
|`AppMenuItemId`|AppMenuItem ID|reference| |18| | |
|`AppName`|Application Name|string| |255| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeleteToken`|Delete Token|string| |255| | |
|`Id`|OAuth Token ID|id| |18| | |
|`LastUsedDate`|Last Used Date|datetime| | | | |
|`RequestToken`|Request Token|string| |255| | |
|`UseCount`|Use Count|int|9| | | |
|`UserId`|User ID|reference| |18| | |

