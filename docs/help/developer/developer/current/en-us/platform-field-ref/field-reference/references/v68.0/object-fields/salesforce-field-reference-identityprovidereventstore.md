---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e80f8443a43d157b6b3d03822fef1d291e746b94cf88a9622e4cd743be7c10f9
title: IdentityProviderEventStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-identityprovidereventstore.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-identityprovidereventstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d275b39e0db87ce4148907ff172c967141d414551e23f50baaa59bec4911126
products:
  - Salesforce Platform
---

# IdentityProviderEventStore

Tracks problems and successes with inbound SAML or OpenID Connect authentication requests from another app provider. It also records outbound SAML responses when Salesforce is acting as an identity provider. IdentityProviderEventStore is a big object. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IdentityProviderEventStore in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppId`|Connected App ID|reference| |18| | |
|`AuthSessionId`|Auth Session ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Status|picklist| |255| | |
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`HasLogoutUrl`|Has Logout URL|boolean| | | | |
|`Id`|Identity Provider Event Store ID|id| |18| | |
|`IdentityUsed`|Identity Used|string| |765| | |
|`InitiatedBy`|Usage Type|picklist| |255| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`RoleId`|Role ID|reference| |18| | |
|`SamlEntityUrl`|Entity ID|string| |1500| | |
|`SsoType`|SSO Type|picklist| |255| | |
|`UserId`|User ID|reference| |18| | |

