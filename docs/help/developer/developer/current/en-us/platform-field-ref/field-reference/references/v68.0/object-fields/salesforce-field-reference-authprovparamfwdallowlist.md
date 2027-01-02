---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 716090ebce140339e158bd3d326639aa9e3be2b7a5f66ccfbdf2c829ae93b25e
title: AuthProvParamFwdAllowlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-authprovparamfwdallowlist.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-authprovparamfwdallowlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6bcc5b585a90ece01706f841d9ef1a11083da6594ab5f207df8c28eeee2a4c3
products:
  - Salesforce Platform
---

# AuthProvParamFwdAllowlist

Represents an allowlisted URL parameter that can be forwarded from authentication provider client configuration URLs to the authorization URL. Use this type to add custom functionality to authentication providers. For example, allowlist a ui_locales parameter and use it to send a user's language preference from Salesforce to the third-party provider's login page. This object is available in API version 62..0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AuthProvParamFwdAllowlist](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authprovparamfwdallowlist.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthProviderId`|Authentication Provider ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Id`|Auth Provider Param Forwarding Allowlist ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Param`|Allowed Parameter Name|string| |128| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

