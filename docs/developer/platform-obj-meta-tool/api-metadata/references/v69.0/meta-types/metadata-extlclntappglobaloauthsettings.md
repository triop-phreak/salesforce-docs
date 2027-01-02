---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffa63c67f248f43fcc0177ff512126a31247e7463c2b5a6232759b33fc591950
title: ExtlClntAppGlobalOauthSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntappglobaloauthsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappglobaloauthsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 788a4ae1f6fe67f324092d016da862ba780e9af142089fc7461a807df7ccae95
products:
  - Salesforce Platform
---

# ExtlClntAppGlobalOauthSettings

Represents the global settings for the OAuth plugin in an external client app. These settings include private and sensitive OAuth consumer information that can’t be packaged and must not be added to source control.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppGlobalOauthSettings components have the suffix `.ecaGlblOauth` and are stored in the `extlClntAppGlobalOauthSets` folder.

## Version

Introduced in API version 59.0.

## Special Access Rules

Access to the OAuth plugin requires orgs to enable the Allow Access to OAuth Consumer Secrets via Metadata API permission in Setup. The View External Client Apps Consumer Secrets in Metadata user permission is required for users with developer roles to configure global OAuth settings.

## Fields

### callbackUrl

- **Type:** string
- **Required:** No
- **Description:** The endpoint that Salesforce calls back to your external client app during OAuth. It’s the OAuth redirect_uri.

### certificate

- **Type:** string
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If the app uses a certificate, the PEM-encoded certificate string. When provided, it enables the JWT Bearer flow.

### consumerKey

- **Type:** string
- **Required:** No
- **Description:** A value used by the consumer for identification to Salesforce. Referred to as client_id in OAuth 2.0.

### consumerSecret

- **Type:** string
- **Required:** No
- **Description:** A value that is combined with the `consumerKey` and used by the consumer for identification to Salesforce. Referred to as client_secret in OAuth 2.0.

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the external client application.

### idTokenConfig

- **Type:** [ExternalAppIdTokenConfig](#externalappidtokenconfig-type)
- **Required:** No
- **Description:** The settings for the ID token.

### isClientCredentialsFlowEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, the OAuth 2.0 client credentials flow is enabled.

### isCodeCredFlowEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** If set to `true`, the external client app can use the Authorization Code and Credentials Flow and its variations for headless login, passwordless login, and guest user identity services in an off-platform app. Headless registration isn’t currently supported for external client apps. The default value is `false`.

To use this field, the Authorization Code and Credentials Flow must be enabled for your org in OAuth and OpenID Connect settings.

### isCodeCredPostOnly

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, for the Authorization Code and Credentials Flow, the external client app is required to send the user’s credentials to the Salesforce `services/oauth2/authorize` endpoint in the body of a POST request. If set to `false`, the app can send a POST or GET request with the user’s credentials in the request body or in a Basic authorization header. The default value is `false`.

### isConsumerSecretOptional

- **Type:** boolean
- **Required:** No
- **Description:** If set to `false` (default), the external app’s client secret is required in exchange for an access token in the OAuth 2.0 web server flow. If set to `true`, the external app’s client secret is optional.

### isDeviceFlowEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, the external client app can use the OAuth 2.0 device flow.

### isDPopEnabled

- **Type:** boolean
- **Required:** No

### isEnforceRefreshTokenTTL

- **Type:** boolean
- **Required:** No

### isIntrospectAllTokens

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, authorizes the external app to introspect all access and refresh all tokens. If set to `false` (default), the external client app can introspect its own tokens.

### isMtlsEnabled

- **Type:** boolean
- **Required:** No

### isNamedUserJwtEnabled

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, the external client app issues JSON Web Token (JWT)-based access tokens. If set to `false`, it issues opaque access tokens. The default value is `false`

Available in API version 61.0 and later.

### isPkceRequired

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true` (default) Proof Key for Code for Exchange (PKCE) is required for OAuth integration. If set to `false`, PKCE is optional.

### isRefreshTokenRotationEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, the refresh token rotation is enabled.

### isSecretRequiredForRefreshToken

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true` (default), the app’s client secret is required in the authorization request of a refresh token and hybrid refresh token flow. If set to `false` and an app sends the client secret in the authorization request, Salesforce still validates it.

### isSecretRequiredForTokenExchange

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, the app’s client secret is required for token exchange.

### isTokenExchangeEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, token exchange is enabled.

### label

- **Type:** string
- **Required:** No
- **Description:** External Client Application Global OAuth Settings name.

### shouldRotateConsumerKey

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, the OAuth external client app's consumer key is replaced with a newly generated key on metadata deploy.. To maintain security, if this field is set to `true`, you must include the ignore warnings attribute in the deploy command. Default is `false`.

### shouldRotateConsumerSecret

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, the OAuth external client app’s consumer secret is replaced with a newly generated secret on metadata deploy. To maintain security, if this field is set to `true`, you must include the ignore warnings attribute in the deploy command. Default is `false`.

## ExternalAppIdTokenConfig Type

Represents configurations that determine the ID token attributes.

### Fields

#### idTokenAudience

- **Type:** string
- **Required:** No
- **Description:** The audience that this ID token is intended for. The value is an array of case-sensitive strings. If no audiences are specified, the `client_id` of the relying party is returned as the default audience. Otherwise, the other audiences are returned with the `client_id` in the `aud` value.

#### idTokenIncludeAttributes

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether attributes are included in the ID token (`true`) or not (`false`).

#### idTokenIncludeCustomPermissions

- **Type:** boolean
- **Required:** No

#### idTokenIncludeStandardClaims

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether standard claims about the authentication event are included in the ID token (`true`) or not (`false`).

#### idTokenValidityInMinutes

- **Type:** int
- **Required:** No
- **Description:** The length of time that the ID token is valid for after it’s issued. The value can be 1–720 minutes. The default value is 2 minutes.

## Declarative Metadata Sample Definition

This example shows an ExtlClntAppGlobalOauthSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExtlClntAppGlobalOauthSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <callbackUrl>https://www.example.com</callbackUrl>
    <externalClientApplication>myeca</externalClientApplication>
    <idTokenConfig>
        <idTokenAudience>SalesforceAudience</idTokenAudience>
        <idTokenIncludeStandardClaims>true</idTokenIncludeStandardClaims>
        <idTokenValidityInMinutes>0</idTokenValidityInMinutes>
    </idTokenConfig>
    <isConsumerSecretOptional>false</isConsumerSecretOptional>
    <isIntrospectAllTokens>false</isIntrospectAllTokens>
    <isPkceRequired>true</isPkceRequired>
    <isSecretRequiredForRefreshToken>false</isSecretRequiredForRefreshToken>
    <label>myecaglobalset</label>
    <shouldRotateConsumerKey>false</shouldRotateConsumerKey>
    <shouldRotateConsumerSecret>false</shouldRotateConsumerSecret>
</ExtlClntAppGlobalOauthSettings>
```

This example `package.xml` references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExternalClientApplication</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppOauthSettings</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppGlobalOauthSettings</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppOauthConfigurablePolicies</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppConfigurablePolicies</name>
    </types>
    <version>60.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

