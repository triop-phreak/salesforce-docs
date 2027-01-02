---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38a29360ed078dec67006dc8224b27c6c40229ca78dbcf3bb4be29dc88398659
title: AuthProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-authprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-authprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b919be77768844b2a9935c5372f6ed2910947461295aa8de4c3379b7a32f2972
products:
  - Salesforce Platform
---

# AuthProvider

Represents an authentication provider (auth provider). An auth provider lets users log in to Salesforce from an external service provider such as Facebook, Google, or GitHub.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Authentication providers are stored in the `authproviders` directory. The file name matches the URL suffix, and the extension is `.authprovider`. For example, an auth provider with URL suffix `FacebookProvider` is stored in `authproviders/FacebookProvider.authprovider`.

## Version

Authentication providers are available in API version 27.0 and later.

## Special Access Rules

Only users with the Customize Application and Manage AuthProviders permissions can access this object.

## Fields

### appleTeam

- **Type:** string
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Required when using Apple as a third-party authentication provider. A 10-character team ID, obtained from an Apple developer account.

### authorizeUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Required when creating an OpenID Connect authentication provider. The OAuth authorization endpoint URL. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value. For details, see “Usage.”

### consumerKey

- **Type:** string
- **Required:** No
- **Description:** The app’s key that is registered at the third-party (external) authentication provider.

In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value. For details, see “Usage.”

### consumerSecret

- **Type:** string
- **Required:** No
- **Description:** The consumer secret of the app that is registered at the third-party provider. After it’s set, you can’t change the value. When using `create()`, this field must be encrypted. To create an encrypted form of the consumer secret from plaintext:

1. Create an authentication provider with the `consumerSecret` plaintext value.
2. Save the authentication provider.
3. Create an outbound change set that includes the authentication provider component.

The new change set .xml file has an entry in the form `<consumerSecret>++XYZ++</consumerSecret>` where ++XYZ++ is the encrypted secret.

In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value. For details, see Usage.

If a consumer secret is defined on an authentication provider, the consumer secret is always exported as a placeholder value, not as an encrypted secret.

### controlPlane

- **Type:** MuleSoftControlPlane (enumeration of type string)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Required when using MuleSoft as a third-party authentication provider. Environment where the MuleSoft Anypoint Platform control plane is hosted. The control plane is the part of the Anypoint Platform architecture that includes Anypoint Exchange and determines the login URL. If you select User-Specified, you must enter the Consumer Key and Consumer Secret. Obtain the values from the MuleSoft connected app that you created to store the authentication details for your Salesforce org. Valid values include:
- **Possible values:**
  - **None** — User-specified control plane. If you select `None`, you must enter the Consumer Key and Consumer Secret. Obtain the values from the MuleSoft connected app that you created to store the authentication details for your Salesforce org.
  - **US** — US control plane
  - **EU** — EU control plane

### customMetadataTypeRecord

- **Type:** string
- **Required:** No
- **Introduced:** API version 36.0
- **Description:** Required when creating a custom authentication provider plug-in. The API name of the custom authentication provider.

### defaultScopes

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** For OpenID Connect authentication providers, the scopes to send with the authorization request, if not specified when a flow starts. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value. See “Usage.”

### ecKey

- **Type:** string
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Required when using Apple as a third-party authentication provider. A private key generated by Apple.

### errorUrl

- **Type:** string
- **Required:** No
- **Description:** A custom error URL for the authentication provider to use to report errors.

### executionUser

- **Type:** string
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** Required to specify a registration handler. The username of the Salesforce admin or system user who runs the Apex handler or flow. The execution user provides the context in which the registration handler runs. For example, if the handler creates a contact, the creation can be easily traced back to the registration process. In production, use a system user. The user must have the Manage Users permission.

### flow

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** A flow for the registration handler. The flow must be of the Identity User Registration Flow type.

You can use either a flow or an Apex class for the registration handler. To use an Apex class instead, omit the `flow` field and specify an Apex class in the `registrationHandler` field.

### flowDefaultAccount

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** For authentication providers that use a flow registration handler, the default account that new external users are assigned to. If you include this field, Salesforce automatically uses it for the `defaultAccountId` variable in the Authentication Provider User Registration standard flow.

A default account is required to use a flow registration handler to create and update external users. You can specify a default account here or in the flow itself. If you use both, the default account that's configured in the flow takes precedent.

### flowDefaultProfile

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** For authentication providers that use a flow registration handler, the default profile that new users are assigned to. If you include this field, Salesforce automatically uses it for the `defaultProfileId` variable in the Authentication Provider User Registration standard flow.

A default profile is required to use a flow registration handler. You can specify a default profile here or in the flow itself. If you use both, the default profile that's configured in the flow takes precedent.

### friendlyName

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for the authentication provider.

### iconUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 32.0
- **Description:** The path to an icon to use as a button on the login page. Users click the button to log in with the associated authentication provider, such as Twitter or Facebook.

### idTokenIssuer

- **Type:** string
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** The source of the authentication token in `https:` URI format. This field is available when configuring an OpenID Connect or Microsoft authentication provider. If provided, Salesforce validates the returned `id_token` value. OpenID Connect requires returning an `id_token` value with the `access_token` value.

### includeOrgIdInIdentifier

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 32.0
- **Description:** Used to differentiate between users with the same user ID from two sources (such as two sandboxes). If enabled (`true`), Salesforce stores the org ID of the third-party identity in addition to the user ID. After you enable this setting, you can’t disable it. Applies only to a Salesforce-managed auth provider.

### isPkceEnabled

- **Type:** boolean (enumeration of type string)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether the OAuth 2.0 Proof Key for Code Exchange (PKCE) security extension is enabled (`true`) or not (`false`). You can enable PKCE for these `providerType` values.
- **Possible values:**
  - **Custom**
  - **Facebook**
  - **Google**
  - **Microsoft**
  - **OpenIdConnect**
  - **Salesforce** — .

### linkKickoffUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** The URL for linking existing Salesforce users to a third-party account. This field is read-only.

### logoutUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 33.0
- **Description:** The destination for users after they log out if they authenticated using single sign-on. The URL must be fully qualified with an http or https prefix, such as `https://acme.my.salesforce.com`.

### oauthKickoffUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** The URL for obtaining OAuth access tokens for a third party. This field is read-only.

### paramForwardAllowlist

- **Type:** [AuthProvParamFwdAllowlist[]](#authprovparamfwdallowlist-type)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** An allowlisted URL parameter that can be forwarded from the authentication provider's client configuration URLs to the authorization URL.

### plugin

- **Type:** string
- **Required:** No
- **Introduced:** API version 36.0
- **Description:** An existing Apex class that extends the `Auth.AuthProviderPluginClass` abstract class.

### portal

- **Type:** string
- **Required:** No
- **Description:** This field is used only with portals, which are deprecated. Salesforce doesn’t support creating portals, but existing portals are supported.

### providerType

- **Type:** AuthProviderType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 36.0
- **Description:** Required. The third-party authentication provider to use. Valid values include:
- **Possible values:**
  - **Apple**
  - **Bitbucket** — Provides authentication for a `Bitbucket` provider. Enables you to connect to Bitbucket from a Lightning Platform application. When logged in to Bitbucket, the app can makes calls to Bitbucket APIs. The `Bitbucket` provider isn’t available as an SSO provider, so users can’t log in to a Salesforce org using their Bitbucket login credentials. Available in API version 61.0 and higher.
  - **Custom** — A provider configured with a custom authentication provider plug-in. Available in API version 36.0 and later.
  - **Facebook** — .
  - **GitHub** — Provides authentication for a `GitHub` provider. Used to log in users of your Lightning Platform app to GitHub using OAuth. When logged in to GitHub, your app can make calls to GitHub APIs. The `GitHub` provider isn’t available as an SSO provider, so users can’t log in to your Salesforce org using their GitHub login credentials. Available in API version 35.0 and later.
  - **Google** — .
  - **Janrain** — .
  - **LinkedIn** — . Available in API version 32.0 and later.
  - **Microsoft** — Provides authentication for all services that can be accessed via Microsoft Azure Active Directory. Available in API version 55.0 and later.
  - **MicrosoftACS** — Microsoft Access Control Service typically provides authentication for a Microsoft Office 365 service, like SharePoint Online. The `MicrosoftACS` provider doesn't support SSO. Available in API version 31.0 and later.
  - **MuleSoft** — . Available in API version 57.0 and later.
  - **OpenIdConnect** — . Available in API version 29.0 and later.
  - **Salesforce** — .
  - **Slack** — . Available in API version 54.0 and later.
  - **Twitter** — . Available in API version 32.0 and later.

### registrationHandler

- **Type:** string
- **Required:** No
- **Description:** An existing Apex class that implements the `Auth.RegistrationHandler` interface.

You can use either an Apex class or a flow for the registration handler. To use a flow instead, omit the `registrationHandler` field and specify a flow in the `flow` field.

### requireMfa

- **Type:** boolean
- **Required:** No
- **Description:** Requires multi-factor authentication (MFA) for single sign-on with this auth provider based on the MFA status of each user. For this setting to trigger MFA, you must apply MFA directly to users via one of two methods. 1) Enable the org setting Require multi-factor authentication (MFA) for all direct UI logins to your Salesforce org. 2) Assign the user permission multi-factor authentication for User Interface Logins.

### sendAccessTokenInHeader

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** If enabled (`true`), the access token is sent to the `UserInfoUrl` in a header instead of a query string.

### sendClientCredentialsInHeader

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Required when creating an OpenID Connect authentication provider. If enabled (`true`), the client credentials are sent in a header to the `tokenUrl` instead of a query string. The credentials are in the standard OpenID Connect Basic Credentials header format, which is `Basic <token>`, where `<token>` is the base64-encoded string `"clientkey:clientsecret"`.

### sendSecretInApis

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Determines whether the encrypted consumer secret appears in API responses. If enabled (default), the secret appears in the response. If disabled (`false`), responses don’t include the consumer secret. For security, you can disable the setting. However, keep in mind that:

- By disabling this setting, the consumer secret is excluded from API responses in all API versions.
- Change sets and other metadata deployments break because both the consumer key and secret are expected. To fix this problem, insert the consumer key manually during deployment.

The consumer secret is always included in the response as a placeholder value, regardless of the value provided for `sendSecretInApis`.

### ssoKickoffUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** The URL for performing single sign-on into Salesforce from a third party by using its third-party credentials. This field is read-only.

### tokenUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** The OAuth token endpoint URL of an OpenID Connect authentication provider. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value. For details, see “Usage.”

### userInfoUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** The OpenID Connect endpoint URL of the OpenID Connect authentication provider. In API version 33.0 and later, for Salesforce-managed auth providers, leave the field blank to let Salesforce supply and manage the value. For details, see “Usage.”

## AuthProvParamFwdAllowlist Type

Represents an allowlisted URL parameter that can be forwarded from authentication provider client configuration URLs to the authorization URL. Use this type to add custom functionality to authentication providers. For example, allowlist a `ui_locales` parameter and use it to send a user's language preference from Salesforce to the third-party provider's login page. You can allowlist up to 10 parameters.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description for the allowlisted URL parameter.

#### param

- **Type:** string
- **Required:** Yes
- **Description:** The name of the parameter, such as `ui_locales` or `login_hint`.

## Declarative Metadata Sample Definition

**note:** Starting in November 2022, enter the `consumerSecret` value as plaintext, for example, `<consumerSecret>yourplaintextconsumersecret</consumerSecret>`. Existing consumer secrets that were entered as encrypted values can be deployed throughout the Winter ‘23 release.

```
<?xml version="1.0" encoding="UTF-8"?>
<AuthProvider xmlns="http://soap.sforce.com/2006/04/metadata">
    <consumerKey>yourappkey</consumerKey>
    <consumerSecret>PwdVxXjzu3NCZ3MD4He+wA==</consumerSecret>
    <executionUser>admin@your.org</executionUser>
    <friendlyName>FacebookAuthProvider</friendlyName>
    <providerType>Facebook</providerType>
    <registrationHandler>RegistrationHandler</registrationHandler>
    <sendSecretInApis>true</sendSecretInApis>     
</AuthProvider>
```

This example package manifest references the previous AuthProvider definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>FacebookAuthProvider</members>
        <name>AuthProvider</name>
    </types>
    <version>28.0</version>
</Package>
```

## Usage

Salesforce provides default authentication providers, called Salesforce-managed auth providers, to simplify setting up these service providers for authentication.

- Apple
- Bitbucket
- Facebook
- GitHub
- Google
- Janrain
- LinkedIn
- Microsoft
- Microsoft Access Control Service
- MuleSoft
- Salesforce
- Slack

To use a Salesforce-managed auth provider, leave these fields blank when creating your auth provider from the Auth. Provider Setup page.

- `authorizeUrl`
- `consumerKey`
- `consumerSecret`
- `defaultScopes`
- `tokenURL`
- `userInfoUrl`

**note:** If you provide a value for one of these fields, you must also provide a value for `consumerKey` and `consumerSecret`.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

