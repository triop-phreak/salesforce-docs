---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e93a06fafc32e81cf81f01191c04e5b1685761933a169ed8cf74a30e190a91ed
title: OauthTokenExchangeHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-oauthtokenexchangehandler.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-oauthtokenexchangehandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2234ee48230450fe4230023ef2c3bece5b8f07cf2bf28761f16dbdae47c3b7b8
products:
  - Salesforce Platform
---

# OauthTokenExchangeHandler

Represents a token exchange handler. The token exchange handler also consists of an Apex class. During the OAuth 2.0 token exchange flow, the token exchange handler is used to validate tokens from an external identity provider and to map users to Salesforce. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OauthTokenExchangeHandler](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_oauthtokenexchangehandler.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Oauth Token Exchange Handler ID|id| |18| | |
|`IsContactCreationAllowed`|Allow contact creation|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnabled`|Enabled|boolean| | | | |
|`IsUserCreationAllowed`|Allow user creation|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SupportedTokenTypesAccessToken`|Access Token|boolean| | | | |
|`SupportedTokenTypesIdToken`|ID Token|boolean| | | | |
|`SupportedTokenTypesJwt`|JWT|boolean| | | | |
|`SupportedTokenTypesRefreshToken`|Refresh Token|boolean| | | | |
|`SupportedTokenTypesSaml2`|SAML 2|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TokenHandlerApexId`|Class ID|reference| |18| | |

