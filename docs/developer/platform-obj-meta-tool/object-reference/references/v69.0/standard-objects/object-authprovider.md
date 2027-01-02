---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75a4f34b277875bd45834b3e27d8ff53a712d17b4dc27f18aba342cf42896212
title: AuthProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fc8457c4c706b579c8b2e20bac82ece16a42a1d7d7d541c98678a3ae2271ca2
products:
  - Salesforce Platform
---

# AuthProvider

Represents an authentication provider (auth provider). An auth provider lets users log in to your Salesforce org from an external service provider, such as Facebook, Google, or GitHub.

## Version

Introduced in API version 27.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Only users with Customize Application and Manage AuthProviders permissions can access this object.

## Fields

### AppleTeam

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** Required when using Apple as a third-party authentication provider. A 10-character team ID, obtained from an Apple developer account.

### AuthorizeUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** Required when creating an OpenID Connect authentication provider. The OAuth authorization endpoint URL. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value.

### ConsumerKey

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The app’s key that is registered at the third-party (external) authentication provider. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value.

### ConsumerSecret

- **Type:** string
- **Properties:** Create, Nillable
- **Description:** The consumer secret of the authentication provider that is registered at the third-party SSO provider. It’s used by the consumer for identification to Salesforce. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value. You can create your own consumer secret on `create()`. However, after you set it, you can’t change the value.

### CustomMetadataTypeRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 36.0
- **Description:** Required when creating a custom authentication provider plug-in. The API name of the custom authentication provider.

### DefaultScopes

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** For OpenID Connect authentication providers, the scopes to send with the authorization request, if not specified when a flow starts. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Used when referring to the authentication provider from a program.

### EcKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** Required when using Apple as a third-party authentication provider.

### ErrorUrl

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A custom error URL for the authentication provider to use to report errors.

### ExecutionUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 27.0
- **Description:** Required to specify a registration handler. The username of the Salesforce admin or system user who runs the Apex handler or flow. The execution user provides the context in which the registration handler runs. For example, if the handler creates a contact, the creation can be easily traced back to the registration process. In production, use a system user. The user must have the Manage Users permission.
- **Relationship name:** ExecutionUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### FlowDefaultAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** For authentication providers that use a flow registration handler, the default account that new external users are assigned to. If you include this field, Salesforce automatically uses it for the `defaultAccountId` variable in the Authentication Provider User Registration standard flow.

A default account is required to use a flow registration handler for external users. You can specify a default account here or in the flow itself. If you use both, the default account that's configured in the flow takes precedent.
- **Relationship name:** FlowDefaultAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### FlowDefaultProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** For authentication providers that use a flow registration handler, the default profile that new users are assigned to. If you include this field, Salesforce automatically uses it for the `defaultProfileId` variable in the Authentication Provider User Registration standard flow.

A default profile is required to use a flow registration handler. You can specify a default profile here or in the flow itself. If you use both, the default profile that's configured in the flow takes precedent.
- **Relationship name:** FlowDefaultProfile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### FlowId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** Flow
- **Relationship type:** relationship
- **Refers to:** FlowDefinition

### FriendlyName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. A user-friendly name for the authentication provider.

### IconUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 32.0
- **Description:** The path to an icon to use as a button on the login page. Users click the button to log in with the associated authentication provider, such as Twitter or Facebook.

### IdTokenIssuer

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 30.0
- **Description:** The source of the authentication token in `https:` URI format. This field is available when configuring an OpenID Connect or Microsoft authentication provider. If provided, Salesforce validates the returned `id_token` value. OpenID Connect requires returning an `id_token` value with the `access_token` value.

### LinkKickoffUrl

- **Type:** url
- **Properties:** Nillable
- **Introduced:** API version 43.0
- **Description:** The URL for linking existing Salesforce users to a third-party account. This field is read-only.

### LogoutUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 33.0
- **Description:** The destination for users after they log out if they authenticated using single sign-on. The URL must be fully qualified with an http or https prefix, such as `https://acme.my.salesforce.com`.

### OauthKickoffUrl

- **Type:** url
- **Properties:** Nillable
- **Introduced:** API version 43.0
- **Description:** The URL for obtaining OAuth access tokens for a third party. This field is read-only.

### OptionsIncludeOrgIdInId

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 32.0
- **Description:** Used to differentiate between users with the same user ID from two sources (such as two sandboxes). If enabled (`true`), Salesforce stores the org ID of the third-party identity in addition to the user ID. After you enable this setting, you can’t disable it. Applies only to a Salesforce-managed auth provider.

### OptionsIsBitbucket

- **Type:** boolean

### OptionsIsEasyOrgSignupApp

- **Type:** boolean

### OptionsIsEasySlackSeamlessApp

- **Type:** boolean

### OptionsIsEasySlackSeamlessDevApp

- **Type:** boolean

### OptionsIsEmi

- **Type:** boolean

### OptionsIsEmiSnapchatAds

- **Type:** boolean

### OptionsIsEmiTikTokAds

- **Type:** boolean

### OptionsIsFacebookLiveMessageApp

- **Type:** boolean

### OptionsIsGlobalGoogleMailApp

- **Type:** boolean

### OptionsIsGlobalGoogleMailAppPremium

- **Type:** boolean

### OptionsIsGoogleAnalyticsConnector

- **Type:** boolean

### OptionsIsGoogleRtcApps

- **Type:** boolean

### OptionsIsGoogleWorkspace

- **Type:** boolean

### OptionsIsLinkedInSalesNavigator

- **Type:** boolean

### OptionsIsLinkedInV2

- **Type:** boolean

### OptionsIsMatchCallbackEnabledByAdmin

- **Type:** boolean

### OptionsIsMessagingAuthRequest

- **Type:** boolean

### OptionsIsMuleSoftEU

- **Type:** boolean

### OptionsIsMuleSoftUS

- **Type:** boolean

### OptionsIsNewSerialization

- **Type:** boolean

### OptionsIsPkceEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 59.0
- **Description:** If set to `true`, the authentication provider uses the OAuth 2.0 Proof Key for Code Exchange (PKCE) extension, which improves the security of the provider’s authorization flow. This field applies only to these `providerType` values:

- `Custom`
- `Facebook`
- `Google`
- `Microsoft`
- `OpenIdConnect`
- `Salesforce`.

### OptionsIsSalesforceRmh

- **Type:** boolean

### OptionsIsSalesforceTestRmh

- **Type:** boolean

### OptionsIsSegmentIntelligence

- **Type:** boolean

### OptionsIsWebDataConnector

- **Type:** boolean

### OptionsMatchCallbackToInitDomain

- **Type:** boolean

### OptionsRequireMfa

- **Type:** boolean
- **Properties:** Filter
- **Description:** Requires multi-factor authentication (MFA) for single sign-on with this auth provider based on the MFA status of each user. For this setting to trigger MFA, you must apply MFA directly to users via one of two methods. 1) Assign the user permission Multi-Factor Authentication for User Interface Logins. 2) Enable the org setting Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org.

### OptionsSendAccessTokenInHeader

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 30.0
- **Description:** If enabled (`true`), the access token is sent to the `UserInfoUrl` in a header instead of a query string.

### OptionsSendClientCredentialsInHeader

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 30.0
- **Description:** Required when creating an OpenID Connect authentication provider. If enabled (`true`), the client credentials are sent in a header to the `tokenUrl` instead of a query string. The credentials are in the standard OpenID Connect Basic Credentials header format, which is `Basic <token>`, where `<token>` is the base64-encoded string `"clientkey:clientsecret"`.

### OptionsSendSecretInApis

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 47.0
- **Description:** Determines whether the encrypted consumer secret appears in API responses. If enabled (default), the secret appears in the response. If disabled (`false`), responses don’t include the consumer secret. For security, you can disable the setting. However, keep in mind that:

- By disabling this setting, the consumer secret is excluded from API responses in all API versions.
- Change sets and other metadata deployments break because both the consumer key and secret are expected. To fix this problem, insert the consumer key manually during deployment.

### PluginId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 36.0
- **Description:** An existing Apex class that extends the `Auth.AuthProviderPluginClass` abstract class.
- **Relationship name:** Plugin
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### PortalId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Portal
- **Relationship type:** relationship
- **Refers to:** Portal

### ProviderType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The third-party authentication provider to use. Valid values include:
- **Possible values:**
  - **Apple** — Apple
  - **Bitbucket** — Bitbucket — Provides authentication for a `Bitbucket` provider. Enables you to connect to Bitbucket from a Lightning Platform application. When logged in to Bitbucket, the app can makes calls to Bitbucket APIs. The `Bitbucket` provider isn’t available as an SSO provider, so users can’t log in to a Salesforce org using their Bitbucket login credentials. Available in API version 61.0 and higher.
  - **CommerceCloudAccountManager** — CommerceCloudAccountManager
  - **Confluence3LO** — Confluence3LO
  - **Custom** — Custom — A provider configured with a custom authentication provider plug-in. Available in API version 36.0 and later.
  - **Facebook** — Facebook
  - **GitHub** — GitHub — Provides authentication for a `GitHub` provider. Used to log in users of your Lightning Platform app to GitHub using OAuth. When logged in to GitHub, your app can make calls to GitHub APIs. The `GitHub` provider isn’t available as an SSO provider, so users can’t log in to your Salesforce org using their GitHub login credentials. Available in API version 35.0 and later.
  - **Google** — Google
  - **Janrain** — Janrain
  - **LinkedIn** — LinkedIn
  - **Microsoft** — Microsoft
  - **MicrosoftACS** — MicrosoftACS — Microsoft Access Control Service provides authentication for a Microsoft Office 365 service, like SharePoint Online. The `MicrosoftACS` provider doesn't support SSO. Available in API version 31.0 and later.
  - **MuleSoftAnypointPlatform** — MuleSoftAnypointPlatform
  - **OpenIdConnect** — OpenIdConnect
  - **Salesforce** — Salesforce
  - **Slack** — Slack
  - **Twitter** — Twitter

### RegistrationHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An existing Apex class that implements the `Auth.RegistrationHandler` interface.
- **Relationship name:** RegistrationHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### SsoKickoffUrl

- **Type:** url
- **Properties:** Nillable
- **Introduced:** API version 43.0
- **Description:** The URL for performing SSO into Salesforce from a third party by using its third-party credentials. This field is read-only.

### TokenUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The OAuth token endpoint URL of an OpenID Connect authentication provider. In API version 33.0 and later, for Salesforce-managed auth providers for sandbox use cases only, leave the field blank to let Salesforce supply and manage the value.

### UserInfoUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The OpenID Connect endpoint URL of the OpenID Connect authentication provider. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value.

