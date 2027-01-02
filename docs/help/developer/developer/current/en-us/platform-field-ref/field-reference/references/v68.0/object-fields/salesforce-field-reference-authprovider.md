---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6d155052896b5a89f1d7f598fbda888bf4f57cd7fa57ca865706a4dd878169f
title: AuthProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-authprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-authprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07a1aee10cd5066fab726f06031695b160dc526403d4b61f9f340a3495c59a4c
products:
  - Salesforce Platform
---

# AuthProvider

Represents an authentication provider (auth provider). An auth provider lets users log in to your Salesforce org from an external service provider, such as Facebook, Google, or GitHub. This object is available in API version 27.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AuthProvider](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_authprovider.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppleTeam`|Apple Team|string| |12| | |
|`AuthorizeUrl`|Authorize Endpoint URL|url| |1024| | |
|`ConsumerKey`|Consumer Key|string| |256| | |
|`ConsumerSecret`|Consumer Secret|string| |100| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomMetadataTypeRecord`|Custom Metadata Type Record|string| |15| | |
|`DefaultScopes`|Default Scopes|string| |256| | |
|`DeveloperName`|URL Suffix|string| |32| | |
|`EcKey`|Elliptic Curve Key|string| |30| | |
|`ErrorUrl`|Custom Error URL|string| |500| | |
|`ExecutionUserId`|User ID|reference| |18| | |
|`FlowDefaultAccountId`|Account ID|reference| |18| | |
|`FlowDefaultProfileId`|Profile ID|reference| |18| | |
|`FriendlyName`|Name|string| |32| | |
|`IconUrl`|Icon URL|url| |1024| | |
|`Id`|Authentication Provider ID|id| |18| | |
|`IdTokenIssuer`|Token Issuer|string| |1024| | |
|`LinkKickoffUrl`|Existing User Linking URL|url| |255| | |
|`LogoutUrl`|Custom Logout URL|url| |1500| | |
|`OauthKickoffUrl`|OAuth-Only Initialization URL|url| |255| | |
|`OptionsIncludeOrgIdInId`|Include identity organization's Organization ID for third-party account linkage|boolean| | | | |
|`OptionsIsBitbucket`|isBitbucket|boolean| | | | |
|`OptionsIsEmi`|IsEmi|boolean| | | | |
|`OptionsIsEmiSnapchatAds`|IsEmiSnapchatAds|boolean| | | | |
|`OptionsIsEmiTikTokAds`|IsEmiTikTokAds|boolean| | | | |
|`OptionsIsLinkedInV2`|IsLinkedInV2|boolean| | | | |
|`OptionsIsMuleSoftEU`|isMuleSoftEU|boolean| | | | |
|`OptionsIsMuleSoftUS`|isMuleSoftUS|boolean| | | | |
|`OptionsIsPkceEnabled`|isPkceEnabled|boolean| | | | |
|`OptionsIsSegmentIntelligence`|IsSegmentIntelligence|boolean| | | | |
|`OptionsIsWebDataConnector`|IsWebDataConnector|boolean| | | | |
|`OptionsRequireMfa`|requireMfa|boolean| | | | |
|`OptionsSendAccessTokenInHeader`|Send access token in header|boolean| | | | |
|`OptionsSendClientCredentialsInHeader`|Send client credentials in header|boolean| | | | |
|`OptionsSendSecretInApis`|Include Consumer Secret in SOAP API Responses|boolean| | | | |
|`PluginId`|Class ID|reference| |18| | |
|`ProviderType`|Provider Type|picklist| |40| | |
|`RegistrationHandlerId`|Class ID|reference| |18| | |
|`SsoKickoffUrl`|Single Sign-On Initialization URL|url| |255| | |
|`TokenUrl`|Token Endpoint URL|url| |1024| | |
|`UserInfoUrl`|User Info Endpoint URL|url| |1024| | |

