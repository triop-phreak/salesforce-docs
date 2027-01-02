---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac912b95138c43552ddad11d83c6f922b0dd97080ce063f7781d71f1cdaba8b0
title: ThirdPartyAccountLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-thirdpartyaccountlink.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-thirdpartyaccountlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2bb2428446e46edfc17f538791adaab8777b5a46a0ec8623e2234917c15f815
products:
  - Salesforce Platform
---

# ThirdPartyAccountLink

Represents the list of external users who authenticated using an authentication provider. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ThirdPartyAccountLink](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_thirdpartyaccountlink.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Handle`|External User Handle|string| |375| | |
|`Id`|Third Party Account Link ID|id| |18| | |
|`IsNotSsoUsable`|Is Not SSO Usable|boolean| | | | |
|`Provider`|Provider|string| |128| | |
|`RemoteIdentifier`|External User Id|string| |128| | |
|`SsoProviderId`|Authentication Provider ID|reference| |18| | |
|`SsoProviderName`|Single Sign-On Provider Name|string| |255| | |
|`ThirdPartyAccountLinkKey`|Third Party Account Link Unique Key|string| |255| | |
|`UserId`|User ID|reference| |18| | |

