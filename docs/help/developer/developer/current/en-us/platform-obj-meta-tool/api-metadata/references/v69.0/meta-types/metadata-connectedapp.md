---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42625ebdf4c094ab8260e09ea1088abe168f1fe78ba12493de1ec3ec73b340c5
title: ConnectedApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-connectedapp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-connectedapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5487c52334d8e4fa98e25e85994f6b75d92fcf90fc75e4641876195fabb9332e
products:
  - Salesforce Platform
---

# ConnectedApp

Represents a connected app configuration. A connected app enables an external application to integrate with Salesforce using APIs and standard protocols, such as SAML, OAuth, and OpenID Connect. Connected apps use these protocols to authenticate, authorize, and provide single sign-on (SSO) for external apps. The external apps that are integrated with Salesforce can run on the customer success platform, other platforms, devices, or SaaS subscriptions.

**important:** Connected apps creation is restricted as of Spring ‘26. You can use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1) for more details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ConnectedApp components have the suffix `.connectedApp` and are stored in the `connectedApps` folder.

## Version

Introduced in API version 29.0.

## Fields

### attributes

- **Type:** [ConnectedAppAttribute[]](#connectedappattribute-type)
- **Required:** No
- **Description:** A custom attribute of the connected app.

### canvas

- **Type:** [CanvasMetadata](#canvasmetadata-type)
- **Required:** No

### canvasConfig

- **Type:** [ConnectedAppCanvasConfig](#connectedappcanvasconfig-type)
- **Required:** No

### contactEmail

- **Type:** string
- **Required:** Yes
- **Description:** Required. The email address that Salesforce uses to contact you or your support team.

### contactPhone

- **Type:** string
- **Required:** No
- **Description:** The phone number for Salesforce to use to contact you.

### description

- **Type:** string
- **Required:** No
- **Description:** An optional description for your app.

### iconUrl

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

### infoUrl

- **Type:** string
- **Required:** No
- **Description:** An optional URL for a web page with more information about your app.

### ipRanges

- **Type:** [ConnectedAppIpRange[]](#connectedappiprange-type)
- **Required:** No
- **Description:** Specifies the ranges of IP addresses that can access the app without requiring the user to authenticate with the connected app.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the app.

### logoUrl

- **Type:** string
- **Required:** No
- **Description:** An optional logo for the app. The logo appears with the app’s entry in the list of apps and on the consent page the user sees when authenticating. The URL must use HTTPS, and the logo can't be larger than 125 pixels high or 200 pixels wide. The default logo is a cloud.

### mobileAppConfig

- **Type:** [ConnectedAppMobileDetailConfig](#connectedappmobiledetailconfig-type)
- **Required:** No

### mobileStartUrl

- **Type:** string
- **Required:** No
- **Description:** Users are directed to this URL after they've authenticated when the app is accessed from a mobile device. If you don't give a URL, the user is sent to the app’s default start page after authentication completes. If the connected app that you’re creating is a canvas app, then you can leave this field blank. The Canvas App URL field contains the URL that gets called for the connected app.

### oauthConfig

- **Type:** [ConnectedAppOauthConfig](#connectedappoauthconfig-type)
- **Required:** No
- **Description:** Specifies how your app communicates with Salesforce.

### oauthPolicy

- **Type:** [ConnectedAppOauthPolicy](#connectedappoauthpolicy-type)
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Specifies OAuth access policies associated with your connected app.

### permissionSetName

- **Type:** string[]
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies the permissions required to perform different functions with the connected app. You can assign multiple permission sets to the connected app, but you must enter each permission set name on a separate line. You can’t enter the same permission set name more than one time for each connected app.

You can also change a permission set by replacing the current permission set with a new permission set. Make sure that each permission set name assigned to the connected app is unique.

You can delete individual permission sets or remove all permission sets from a connected app by entering an empty `permissionSetName` string on deployment of the connected app: (`<permissionSetName></permissionSetName>`).

To use this field, the `isAdminApproved` field on the ConnectedAppOauthConfig subtype must be set to `true`.

### plugin

- **Type:** string
- **Required:** No
- **Description:** The name of a custom Apex class that extends `Auth.ConnectedAppPlugin` to customize the behavior of the app.

### pluginExecutionUser

- **Type:** string
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies the user to run the plugin as. If the user isn’t authorized to use the connected app, use the `authorize` method. See the `ConnectedAppPlugin` class in the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_namespace_Auth.htm). Enter a user that is part of your org. Otherwise, the user is removed from this field when you deploy the connected app. If you don’t want to specify a user, you can leave this field empty.

To use this field in an org, the ConAppPluginExecuteAsUser setting must be enabled.

### profileName

- **Type:** string[]
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies the profile (base-level user permissions) required to perform different functions with the connected app. You can assign multiple profiles to the connected app, but you must enter each profile name on a separate line. You can’t enter the same profile name more than one time for each connected app.

You can also change profiles by replacing the current profiles with new profiles. Make sure that each profile name assigned to the connected app is unique.

You can also delete individual profiles or remove all profiles from a connected app by entering an empty `profileName` string on deployment of the connected app: (`<profileName></profileName>`).

To use this field, the `isAdminApproved` field on the ConnectedAppOauthConfig subtype must be set to `true`.

### samlConfig

- **Type:** [ConnectedAppSamlConfig](#connectedappsamlconfig-type)
- **Required:** No
- **Description:** Controls how the app uses single sign-on.

### sessionPolicy

- **Type:** [ConnectedAppSessionPolicy](#connectedappsessionpolicy-type)
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Specifies a connected app’s session policies.

### startUrl

- **Type:** string
- **Required:** No
- **Description:** If the app isn’t accessed from a mobile device, users are directed to this URL after they've authenticated. If you don't give a URL, the user is sent to the app’s default start page after authentication completes. Whether you give a URL or not, the start URL can be updated later by managing the connected app. If the app is accessed from a mobile device, see `mobileStartUrl`. If the connected app that you’re creating is a canvas app, then you can leave this field empty. The Canvas App URL field contains the URL that gets called for the connected app.

## CanvasMetadata Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### accessMethod

- **Type:** string
- **Required:** Yes

#### canvasOptions

- **Type:** string
- **Required:** No

#### canvasUrl

- **Type:** string
- **Required:** Yes

#### lifecycleClass

- **Type:** string
- **Required:** No

#### locationOptions

- **Type:** string
- **Required:** No

#### samlInitiationMethod

- **Type:** string
- **Required:** No

## ConnectedAppAttribute Type

Represents the field names that make up a custom attribute when using SAML with a ConnectedApp. Customize these values to a specific service provider.

### Fields

#### formula

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value of the attribute.

#### key

- **Type:** string
- **Required:** Yes
- **Description:** Required. The attribute's identifier.

## ConnectedAppCanvasConfig Type

Represents the configuration options of the connected app if it's exposed as a canvas app.

### Fields

#### accessMethod

- **Type:** AccessMethod (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates how the canvas app initiates the OAuth authentication flow.
- **Possible values:**
  - **Get** — OAuth authentication is used, and the user is prompted to allow the third-party application to access their information. When you use this access method, the canvas app must initiate the OAuth authentication flow.
  - **Post** — OAuth authentication is used, but when the administrator installs the canvas app, they implicitly allow access for users. Therefore, the user isn’t prompted to allow the third party to access their user information. When you use this access method, the authentication is posted directly to the canvas app URL.

#### canvasUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The URL of the third-party app that's exposed as a canvas app.

#### lifecycleClass

- **Type:** string
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** The name of the `Canvas.CanvasLifecycleHandler` Apex class, if you've implemented this class for custom parameters.

#### locations

- **Type:** CanvasLocationOptions (enumeration of type string)[]
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Indicates where the canvas app can appear to the user.
- **Possible values:**
  - **Aura** — The canvas app can appear in a custom Lightning component.
  - **AppLauncher** — Reserved for future use.
  - **Chatter** — The canvas app can appear in the app navigation list on the Chatter tab in Salesforce Classic.
  - **ChatterFeed** — The canvas app can appear as a Chatter feed item.
  - **MobileNav** — The canvas app can appear in a mobile card in the Salesforce mobile app. Available in API version 31.0 and later.
  - **None** — The canvas app can appear only in the Canvas App Previewer.
  - **OpenCTI** — The canvas app can appear in the call control tool in Salesforce Classic.
  - **PageLayout** — The canvas app can appear on a page layout. When viewed in the Salesforce mobile app, the canvas app appears in the record detail page. Available in API version 31.0 and later.
  - **Publisher** — The canvas app can appear as a global action.
  - **ServiceDesk** — The canvas app can appear in the footer or sidebars of a console in Salesforce Classic.
  - **UserProfile** — Reserved for future use.
  - **Visualforce** — The canvas app can appear on a Visualforce page.

#### options

- **Type:** CanvasOptions (enumeration of type string)[]
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Indicates whether to hide the **Share** button and header in the publisher for your canvas app and whether the app is a canvas personal app.
- **Possible values:**
  - **HideShare** — The **Share** button is hidden in the publisher for the related canvas app. Available in API version 30.0 and later.
  - **HideHeader** — The header is hidden in the publisher for the related canvas app. Available in API version 30.0 and later.
  - **PersonalEnabled** — End users can install the app as a canvas personal app. Available in API version 32.0 and later.

#### samlInitiationMethod

- **Type:** SamlInitiationMethod (enumeration of type string)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** If you're using SAML single sign-on (SSO), indicates which provider initiates the SSO flow.
- **Possible values:**
  - **IdpInitiated** — Identity provider initiated. Salesforce makes the initial request to start the SSO flow.
  - **SpInitiated** — Service provider initiated. The canvas app starts the SSO flow after it's invoked.
  - **None** — The canvas app isn't using SAML SSO. Available in API version 31.0 and later.

## ConnectedAppIpRange Type

Represents the list of IP addresses that can access the app without requiring the user to authenticate.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Identifies the purpose of the range, such as which part of a network corresponds to this range.

#### end

- **Type:** string
- **Required:** Yes
- **Description:** Required. The last address in the IP range, inclusive.

#### start

- **Type:** string
- **Required:** Yes
- **Description:** Required. The first address in the IP range, inclusive.

## ConnectedAppMobileDetailConfig Type

### Fields

#### applicationBinaryFile

- **Type:** base64Binary
- **Required:** No

#### applicationBinaryFileName

- **Type:** string
- **Required:** No

#### applicationBundleIdentifier

- **Type:** string
- **Required:** No

#### applicationFileLength

- **Type:** int
- **Required:** No

#### applicationIconFile

- **Type:** string
- **Required:** No

#### applicationIconFileName

- **Type:** string
- **Required:** No

#### applicationInstallUrl

- **Type:** string
- **Required:** No

#### devicePlatform

- **Type:** DevicePlatformType (enumeration of type string)
- **Required:** Yes

#### deviceType

- **Type:** DeviceType (enumeration of type string)
- **Required:** No

#### minimumOsVersion

- **Type:** string
- **Required:** No

#### privateApp

- **Type:** boolean
- **Required:** No

#### version

- **Type:** string
- **Required:** Yes

## ConnectedAppOauthAssetToken Type

Specifies an OAuth asset token configuration for the connected app OAuth settings.

### Version

Introduced in API version 49.0.

### Fields

#### assetAudiences

- **Type:** string
- **Required:** Yes
- **Description:** Required. The audience claim associated with the asset token payload. This claim identifies who the JWT is intended for. Value is an array of case-sensitive strings, each containing a `StringOrURI` value. An audience is specified for each intended consumer of the asset token.

#### assetIncludeAttributes

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If set to `true` (default), custom attributes associated with the connected app are included in the asset token payload. If set to `false`, these attributes aren’t included.

#### assetIncludeCustomPerms

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If set to `true` (default), custom permissions associated with the connected app are included in the asset token payload. If set to `false`, these permissions aren’t included.

#### assetSigningCertId

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the JWT certificate’s signing secret. The certificate size can’t exceed 4 KB. If it does, try using a DER encoded file to reduce the size.

#### assetValidityPeriod

- **Type:** int
- **Required:** Yes
- **Description:** Required. The asset token’s validity period. The validity must be the expiration time of the assertion within 3 minutes, expressed as the number of seconds from 1970-01-01T0:0:0Z measured in UTC.

## ConnectedAppOauthConfig Type

Represents the field names that configure how your connected app communicates with Salesforce.

### Fields

#### assetTokenConfig

- **Type:** [ConnectedAppOauthAssetToken](#connectedappoauthassettoken-type)
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** The OAuth asset token configuration for the connected app OAuth settings.

#### callbackUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The endpoint that Salesforce calls back to your connected app during OAuth. It’s the OAuth `redirect_uri`.

#### certificate

- **Type:** string
- **Required:** No
- **Description:** The PEM-encoded certificate string, if the app uses a certificate.

#### consumerKey

- **Type:** string
- **Required:** No
- **Description:** A value used by the consumer for identification to Salesforce. Referred to as `client_id` in OAuth 2.0.

In API version 32.0 and later, you can set this field’s value only during creation. After you define and save the value, it can’t be edited. The value must be alphanumeric, can’t contain special characters or spaces, and must be between 8–256 characters. Consumer keys must be globally unique.

#### consumerSecret

- **Type:** string
- **Required:** No

#### idTokenConfig

- **Type:** [ConnectedAppOauthIdToken](#connectedappoauthidtoken-type)
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** Specifies the ID token configuration for the connected app OAuth settings.

#### isAdminApproved

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** If set to `false` (default), anyone in the org can authorize the app. Users must approve the app the first time they access it.

If set to `true`, only users with the appropriate profile or permission set can access the app. These users don’t have to approve the app before they can access it. Manage profiles for the app by editing each profile’s Connected App Access list. Manage permission sets for the app by editing each permission set’s Assigned Connected App list. This setting isn’t available in Group Edition. Connected app consumers can edit this setting when deploying a connected app in their org.

#### isClientCredentialEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** If set to `true`, the connected app can use the OAuth 2.0 client credentials flow. To use the client credentials flow, you must also specify a user for `oauthClientCredentialUser`.

If set to `false` (default), the connected app can’t use the client credentials flow.

#### isCodeCredentialEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Determines whether the app can use the Authorization Code and Credentials Flow to provide identity services to headless, off-platform apps. The Authorization Code and Credentials Flow is the foundation of headless login, headless registration, headless passwordless login, and headless guest identity.

If set to `true`, the connected app can use the Authorization Code and Credentials Flow and all associated Headless Identity features. The default value is `false`.

#### isCodeCredentialPostOnly

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** For the Authorization Code and Credentials Flow, determines whether the user’s credentials must be sent in the body of the initial HTTPS POST request to the Salesforce authorization endpoint. Requiring the credentials in the POST body instead of in the header improves security.

If set to `true`, the user’s credentials must be included in the POST body. The default value is `false`.

#### isConsumerSecretOptional

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** If set to `false` (default), the connected app’s client secret is required in exchange for an access token in the OAuth 2.0 web server flow.

If the client app can’t keep the client secret confidential and it must use the web server flow, set to `true`. A client secret is still generated for the connected app, but this setting instructs the web server flow not to require the `client_secret` parameter in the access token request. We recommend the user agent flow as a more secure option than web server flow without the secret.

#### isDeviceFlowEnabled

- **Type:** boolean
- **Required:** No

#### isDPopEnabled

- **Type:** boolean
- **Required:** No

#### isEnforceRefreshTokenTTL

- **Type:** boolean
- **Required:** No

#### isIntrospectAllTokens

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** If set to `true`, authorizes the connected app to introspect all access and refresh tokens within the entire org.

If set to `false` (default), the connected app can introspect its own tokens. In addition, an OAuth client that directly registers OAuth 2.0 connected apps through the dynamic client registration endpoint can check the tokens for itself and its registered apps.

#### isIpBindingEnabled

- **Type:** boolean
- **Required:** No

#### isNamedUserJwtEnabled

- **Type:** boolean
- **Required:** No
- **Description:** If set to `true`, the connected app is enabled to issue JSON Web Token (JWT)-based access tokens.

This field is generally available in API version 59.0 and later.

#### isPkceRequired

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Determines whether the Proof Key for Code Exchange (PKCE) extension is required for variations of the OAuth 2.0 authorization code flow configured for the connected app, including the web server flow and Authorization Code and Credentials Flow. For public client apps that can’t keep the consumer secret confidential, such as mobile apps, the PKCE extension helps ensure that the client that initiates an authorization flow is the same client that completes it. For this reason, we always recommend implementing PKCE for public clients. We also strongly recommend that you implement PKCE for private clients.

If set to `true`, the PKCE extension is required and any authorization code flow variations that don’t implement it fail. If set to `false`, you can still implement PKCE but it isn’t required. The default value is `false`.

#### isPKImTLSEnabled

- **Type:** boolean
- **Required:** No

#### isRefreshTokenRotationEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, the connected app issues a new refresh token each time the OAuth refresh token flow is invoked. The old refresh token is automatically invalidated. If a user tries to use a previous refresh token that’s been invalidated, the current refresh token and its associated access tokens get deleted. If set to `false`, the refresh token can be used to obtain multiple access tokens.

#### isSecretRequiredForRefreshToken

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** If set to `true` (default), the app’s client secret is required in the authorization request of a refresh token and hybrid refresh token flow. If set to `false` and an app sends the client secret in the authorization request, Salesforce still validates it.

Select this option for web-server based apps that can protect client secrets. For apps that can’t protect client secrets, such as mobile apps or apps installed on a user’s computer, we recommend against selecting this option.

#### isSecretRequiredForTokenExchange

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, the connected app must include its consumer secret (`client_secret`) in the token request during the OAuth 2.0 token exchange flow. For security, set this field to `true` only if your app has a private client backend where it can keep the secret safe. For public client apps, such as single-page apps and mobile apps, set this field to `false` and don’t include the consumer secret.

#### isTokenExchangeEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If set to `true`, the connected app can use the OAuth 2.0 token exchange flow to exchange tokens from an external identity provider for Salesforce tokens.

#### oauthClientCredentialUser

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The execution user for the OAuth 2.0 client credentials flow. Salesforce returns access tokens on behalf of this user. This user must have the API Only permission.

To use this field, set `isClientCredentialEnabled` to `true` and specify a `consumerKey`.

#### scopes

- **Type:** ConnectedAppOauthAccessScope (enumeration of type string)[]
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** The permissions given by the user running the connected app. When deploying metadata,

When retrieving metadata,
- **Possible values:**
  - **Basic** — Allows access to the user’s identity URL service, and includes `Address`, `Email`, `Phone`, and `Profile`.
  - **Api** — Allows access to the logged-in user’s account over the APIs.
  - **Web** — Allows usage of the `access_token` on the web. This usage also includes `visualforce`, allowing access to Visualforce pages.
  - **Full** — Allows access to all data accessible by the logged-in user.
  - **Chatter** — Allows access to only the Connect REST API resources.
  - **CustomApplications** — Allows access to custom applications, such as those using Visualforce.
  - **RefreshToken** — Allows a refresh token to be returned if you’re eligible to receive one and is synonymous with allowing `OfflineAccess`.
  - **OpenID** — Allows access to the logged-in user's unique identifier for OpenID Connect apps.
  - **Profile** — Allows access to the logged-in user's profile (the same behavior as deploying `Basic`).
  - **Email** — Allows access to the logged-in user's email address (the same behavior as deploying `Basic`).
  - **Address** — Allows access to the logged-in user's street address (the same behavior as deploying `Basic`).
  - **Phone** — Allows access to the logged-in user's phone number value (the same behavior as deploying `Basic`).
  - **OfflineAccess** — Allows the app to interact with the user's data while the user is offline and get a refresh token (the same behavior as deploying `RefreshToken`).
  - **CustomPermissions** — Allows access to the custom permissions in an organization associated with the connected app and shows whether the current user has each permission enabled.
  - **Wave** — Allows access to the Analytics REST API resources. Available in API version 35.0 and later.
  - **Eclair** — Allows access to the Analytics REST API Charts Geodata resource. Available in API version 35.0 and later.
  - **Pardot** — Allows access to Pardot API services on behalf of the user. The full extent of accessible services is managed by the Pardot account. Available in API version 49.0 and later.
  - **Lightning** — Allows hybrid apps to directly obtain Lightning child sessions through the OAuth 2.0 hybrid app token flow and hybrid app refresh token flow. Available in API version 51.0 and later.
  - **Content** — Allows hybrid apps to directly obtain content child sessions through the OAuth 2.0 hybrid app token flow and hybrid app refresh token flow. Available in API version 51.0 and later.
  - **CDPIngest** — Allows access to Data Cloud ingest API services. Customers use these API services to upload and maintain external datasets in the . Available in API version 52.0 and later.
  - **Chatbot** — Allows access to Einstein Bot API services. Available in API version 54.0 and later.
  - **ForgotPassword** — Allows access to Headless Forgot Password API. Assign to an internal integration user to get an access token for authenticated requests to this API. Available in API version 57.0 and later.
  - **UserRegistration** — Allows access to Headless Registration API. Assign to an internal integration user to get an access token for authenticated requests to this API. Available in API version 58.0 and later.
  - **PwdlessLogin** — Allows access to Headless Passwordless Login API. Assign to an internal integration user to get an access token for authenticated requests to this API. Available in API version 59.0 and later.

#### singleLogoutUrl

- **Type:** string
- **Required:** No
- **Description:** The single logout endpoint. This URL is the endpoint where Salesforce sends a logout request when users log out of Salesforce.

## ConnectedAppOauthIdToken Type

Specifies the ID token configuration for the connected app OAuth settings.

### Version

Introduced in API version 43.0.

### Fields

#### idTokenAudience

- **Type:** string
- **Required:** No
- **Description:** The audiences that this ID token is intended for. The value is an array of case-sensitive strings. If no audiences are specified, the OAuth 2.0 `client_id` of the relying party is returned as the default audience. Otherwise, the other audiences are returned with the `client_id` in the `aud` value.

#### idTokenIncludeAttributes

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether attributes are included in the ID token.

#### idTokenIncludeCustomPerms

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether custom permissions are included in the ID token.

#### idTokenIncludeStandardClaims

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether standard claims about the authentication event are included in the ID token.

#### idTokenValidity

- **Type:** int
- **Required:** No
- **Description:** The length of time that the ID token is valid for after it’s issued. The value can be from 1 to 720 minutes. The default is 2 minutes.

## ConnectedAppOauthPolicy Type

Specifies OAuth access policies for the connected app.

### Version

Introduced in API version 49.0.

### Fields

#### ipRelaxation

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies whether a user’s access to the connected app is restricted by IP ranges. Valid options are:
- **Possible values:**
  - **ENFORCE** — (default)—Enforces the IP restrictions configured for the org, such as the IP ranges assigned to a user profile.
  - **BYPASS_2FACTOR** — Allows a user running the app to bypass the org’s IP restrictions when either of these conditions is true.

- The app has a list of allowed IP ranges and is using the web server OAuth authorization flow. Requests coming from only these IPs are allowed.
- The app doesn’t have a list of allowed IP ranges, but it uses the web server authentication flow. And the user successfully completes identity verification if accessing Salesforce from a new browser or device.
  - **BYPASS** — Allows a user to run this app without org IP restrictions.
  - **ENFORCE_RELAXREFRESH** — Enforces the IP restrictions configured for the org, such as the IP ranges assigned to a user profile. However, this option bypasses these restrictions when the connected app uses refresh tokens to get access tokens.

#### isTokenExchangeFlowEnabled

- **Type:** boolean
- **Required:** No

#### refreshTokenPolicy

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies how long a refresh token is valid for.

If refresh tokens are provided, users can continue to access the OAuth-enabled connected app without having to reauthorize when the access token expires, as defined by the session timeout value. The connected app exchanges the refresh token with an access token to start a new session. The Refresh Token policy is evaluated only during usage of the issued refresh token and doesn’t affect a user’s current session. Refresh tokens are required only when a user’s session has expired or isn’t available. For example, you set a refresh token policy to expire the token after 1 hour. If a user uses the app for 2 hours, the user isn’t forced to reauthenticate after 1 hour. However, the user is required to authenticate again when the session expires and the client attempts to exchange its refresh token for a new session.

Valid options are:
- **Possible values:**
  - **zero** — The refresh token is invalid immediately. The user can use the current session (access token) already issued, but can’t obtain a new session when the access token expires.
  - **infinite** — The refresh token is used indefinitely, unless revoked by the user or Salesforce admin. Default setting.
  - **specific_lifetime: number : HOURS, DAYS, MONTHS** — The refresh token is valid for a fixed amount of time. For example, if the policy states `specific_lifetime:1:DAYS`, the user can obtain new sessions for only 24 hours.
  - **specific_inactivity: number : HOURS, DAYS, MONTHS** — The refresh token is valid as long as it’s been used within the specified amount of time. For example, if set to `specific_inactivity:7:DAYS`, and the refresh token isn’t exchanged for a new session within seven days, the next attempt to use the token fails. The expired token can’t generate new sessions. If the refresh token is exchanged within seven days, the token is valid for another seven days. The monitoring period of inactivity also resets.

#### singleLogoutUrl

- **Type:** string
- **Required:** No
- **Description:** If single logout is enabled, specify the single logout URL. Salesforce sends logout requests to this URL when users log out of Salesforce. The single logout URL must be an absolute URL starting with `https://`.

## ConnectedAppSamlConfig Type

Specifies how an app uses single sign-on.

### Fields

#### acsUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The assertion consumer service URL from the service provider.

#### certificate

- **Type:** string
- **Required:** No
- **Description:** The PEM-encoded certificate string, if the app uses a certificate.

#### encryptionCertificate

- **Type:** string
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** The name of the certificate to use for encrypting SAML assertions to the service provider. This certificate is saved in the organization's Certificate and Key Management list.

#### encryptionType

- **Type:** SamlEncryptionType (enumeration of type string)
- **Required:** No
- **Description:** When Salesforce is the identity provider, the SAML configuration can specify the encryption method used for encrypting SAML assertions to the service provider. The service provider detects the encryption method in the SAML assertion for decryption. Valid values are:Available in API version 30.0 and later.
- **Possible values:**
  - **AES_128** — 128–bit key
  - **AES_256** — 256–bit key

#### entityUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The entity ID from your service provider.

#### issuer

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** A URI that sends the SAML response. A service provider can use this URI to determine which identity provider sent the response.

#### samlIdpSLOBindingEnum

- **Type:** SamlIdpSLOBinding (enumeration of type string)
- **Required:** No
- **Introduced:** API version 40.0
- **Description:** The SAML HTTP binding type from the service provider used for single logout.
- **Possible values:**
  - **PostBinding**
  - **RedirectBinding**

#### samlNameIdFormat

- **Type:** SamlNameIdFormatType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates the format the service provider (SP) requires for the user's single sign-on identifier.
- **Possible values:**
  - **Unspecified** — (default)—No format given.
  - **EmailAddress** — Used if the subject type is the user's name or a federation ID (an ID internal to the SP).
  - **Persistent** — Used with the user ID and persistent ID subject types.
  - **Transient** — Used when the subject type is a custom attribute and can change every time the user logs in.

#### samlSigningAlgoType

- **Type:** SamlSigningAlgoType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates the signing algorithm applied to SAML requests and responses when Salesforce is the identity provider. The selected signing algorithm is applied to both single sign-on and single logout responses from your org.
- **Possible values:**
  - **SHA1**
  - **SHA256**

#### samlSloUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 40.0
- **Description:** The SAML single-logout endpoint of the connected app service provider (SP). This endpoint is where SAML LogoutRequests and LogoutResponses are sent when users log out of Salesforce. The SP provides this endpoint.

#### samlSubjectCustomAttr

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** If the `samlSubjectType` is `CustomAttr`, include that custom value here; otherwise, leave empty.

#### samlSubjectType

- **Type:** SamlSubjectType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The single sign-on identifier for the user.
- **Possible values:**
  - **Username** — The user's Salesforce name.
  - **FederationId** — The user's identifier at the service provider. Get this value from the service provider.
  - **UserId** — The user's 15-character Salesforce identifier.
  - **PersistentID** — A persistent opaque identifier that is specific to the identity provider and a service provider.
  - **CustomAttr** — The identifier is taken from a custom field value in `samlSubjectCustomAttr`.

## ConnectedAppSessionPolicy Type

Specifies the configuration options for a connected app’s session policies. Use these policies to define how long a user’s session can last before reauthenticating, to block user access to the connected app, or to require multi-factor authentication (MFA) to access the app.

### Version

Introduced in API version 49.0.

### Fields

#### policyAction

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** If the High Assurance session security level is applied to the connected app, specify associated high assurance action.
- **Possible values:**
  - **Block** — Makes the connected app inaccessible to your org’s users. Blocking an app ends all current user sessions with the connected app and prevents all new sessions.
  - **RaiseSessionLevel** — Requires users to verify their identity with multi-factor authentication when they log in to the connected app. This setting applies to authorization flows that include a user approval step for API logins. These flows are the OAuth 2.0 refresh token flow, web server flow, and user-agent flow. All other flows, such as the JSON Web Token (JWT) bearer token flow, don’t include a user approval step. For flows without a user approval step, API logins with the High Assurance session security level are blocked.

#### sessionLevel

- **Type:** string
- **Required:** No
- **Description:** Applies the High Assurance session security level to the connected app. This session level requires users to verify their identity with multi-factor authentication when they log in to the connected app.

#### sessionTimeout

- **Type:** int
- **Required:** No
- **Description:** The length of time the connected app’s session lasts. If you don’t set a value, Salesforce uses the timeout value in the connected app user’s profile. If the user’s profile doesn’t specify a timeout value, Salesforce uses the timeout value in the org’s Session Settings.

## Declarative Metadata Sample Definition

The following is an example of a ConnectedApp component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ConnectedApp xmlns="http://soap.sforce.com/2006/04/metadata">
    <attributes>
        <formula>$Api.Enterprise_Server_URL_100</formula>
        <key>test</key>
    </attributes>
    <attributes>
        <formula>$Api.Partner_Server_URL_60</formula>
        <key>test1</key>
    </attributes>
   <canvasConfig>
        <accessMethod>Get</accessMethod>
        <canvasUrl>https://salesforce.com</canvasUrl>
        <lifecycleClass>MyCanvasListener</lifecycleClass>
        <locations>Chatter</locations>
        <locations>Visualforce</locations>
        <locations>Aura</locations>
        <locations>Publisher</locations>
        <locations>ChatterFeed</locations>
        <locations>OpenCTI</locations>
        <locations>MobileNav</locations>
        <locations>PageLayout</locations>
        <options>HideShare</options>
        <options>HideHeader</options>
        <options>PersonalEnabled</options>
        <samlInitiationMethod>None</samlInitiationMethod>
    </canvasConfig>
    <canvas>
    	<locationOptions>NONE</locationOptions>
    	<samlInitiationMethod>None</samlInitiationMethod>
    	<accessMethod>Get</accessMethod>
    	<canvasOptions>PE</canvasOptions>
    	<lifecycleClass>MyCanvasListener</lifecycleClass>
    	<canvasUrl>https://salesforce.com</canvasUrl>
	</canvas>
    <contactEmail>example@salesforce.com</contactEmail>
    <contactPhone>1231231234</contactPhone>
    <description>Test App</description>
    <iconUrl>https://c1.sfdcstatic.com/content/dam/sfdc-docs/www/logos/salesforce-logo-cloud.png</iconUrl>
    <infoUrl>https://c1.sfdcstatic.com/content/dam/sfdc-docs/www/logos/salesforce-logo-cloud.png</infoUrl>
    <startUrl>https://www.salesforce.com</startUrl>
    <ipRanges>
        <end>000.0.0.1</end>
        <start>000.0.0.2</start>
	<description>Test</description>
    </ipRanges>
    <ipRanges>
        <end>000.0.0.1</end>
        <start>000.0.0.2</start>
	<description>Test1</description>
    </ipRanges>
    <label>TestApp</label>
    <logoUrl>https://c1.sfdcstatic.com/content/dam/sfdc-docs/www/logos/salesforce-logo-cloud.png</logoUrl>
    <profileName>Test</profileName>
    <permissionSetName>TestPermission</permissionSetName>
    <mobileStartUrl>http://www.mobile.com</mobileStartUrl>
    <mobileAppConfig>
        <applicationBinaryFile></applicationBinaryFile>
        <applicationBinaryFileName>test</applicationBinaryFileName>
        <applicationBundleIdentifier>testtest</applicationBundleIdentifier>
        <applicationIconFileName>test</applicationIconFileName>
	<applicationIconFile>test</applicationIconFile>
	<applicationFileLength>5</applicationFileLength>
        <applicationInstallUrl>https://salesforce.com</applicationInstallUrl>
        <devicePlatform>ios</devicePlatform>
        <deviceType>minitablet</deviceType>
        <minimumOsVersion>2</minimumOsVersion>
        <privateApp>true</privateApp>
        <version>2</version>
    </mobileAppConfig>
    <oauthConfig>
        <assetTokenConfig>
            <assetAudiences>http://asset.audience.com</assetAudiences>
            <assetIncludeAttributes>true</assetIncludeAttributes>
            <assetIncludeCustomPerms>true</assetIncludeCustomPerms>
            <assetSigningCertId>${cert.id}</assetSigningCertId>
            <assetValidityPeriod>1440</assetValidityPeriod>
        </assetTokenConfig>
        <callbackUrl>https://www.callback.com</callbackUrl>
        <!--  NOTE, TEST.orgId will get replaced with the org ID of the context org, so we will have a unique consumer key in every scratch org.  -->
        <consumerKey>3MVG9AOp4kbriZOcnmoLmTrguy9ryzcLbBjoNY...${TEST.orgId}</consumerKey>
		<consumerSecret>3MVG9AOp4k...</consumerSecret>
		<certificate>3MVG9AOp4kbriZOInmoLmTrguy9ryzcLbBjoNY...</certificate>
        <scopes>Basic</scopes>
        <scopes>Chatter</scopes>
        <scopes>OpenID</scopes>
        <scopes>CustomPermissions</scopes>
		<singleLogoutUrl>https://www.logout.com</singleLogoutUrl>
        <isAdminApproved>false</isAdminApproved>
        <isConsumerSecretOptional>false</isConsumerSecretOptional>
        <isIntrospectAllTokens>false</isIntrospectAllTokens>
		<idTokenConfig>
			<idTokenAudience>https://idtoken.audience.com</idTokenAudience>
			<idTokenIncludeAttributes>true</idTokenIncludeAttributes>
			<idTokenIncludeCustomPerms>true</idTokenIncludeCustomPerms>
			<idTokenIncludeStandardClaims>true</idTokenIncludeStandardClaims>
			<idTokenValidity>20</idTokenValidity>
		</idTokenConfig>
    </oauthConfig>
    <oauthPolicy>
        <ipRelaxation>ENFORCE</ipRelaxation>
        <refreshTokenPolicy>infinite</refreshTokenPolicy>
        <singleLogoutUrl>https://www.logout.com</singleLogoutUrl>
    </oauthPolicy>
    <plugin>ConnectedAppPluginTest</plugin>
    <pluginExecutionUser>testuser@salesforce.com</pluginExecutionUser>
    <samlConfig>
        <acsUrl>http://www.acs.com</acsUrl>
        <encryptionType>AES_128</encryptionType>
	<encryptionCertificate>3MVG9AOp4kbriZOInmoLmTrguy9ryzcLbBjoNY...</encryptionCertificate>
	<certificate>3MVG9AOp4kbriZOInmoLmTrguy9ryzcLbBjoNY...</certificate>
	<samlSubjectCustomAttr>test</samlSubjectCustomAttr>
        <entityUrl>http://www.entity.com</entityUrl>
        <issuer>https://salesforce.com</issuer>
        <samlIdpSLOBindingEnum>RedirectBinding</samlIdpSLOBindingEnum>
        <samlNameIdFormat>Unspecified</samlNameIdFormat>
        <samlSloUrl>https://www.salesforce.com</samlSloUrl>
        <samlSubjectType>CustomAttribute</samlSubjectType>
    </samlConfig>
    <sessionPolicy>
        <policyAction>RaiseSessionLevel</policyAction>
        <sessionLevel>HIGH_ASSURANCE</sessionLevel>
        <sessionTimeout>720</sessionTimeout>
    </sessionPolicy>
</ConnectedApp>
```

You can enter multiple callback URL values. At run time, Salesforce validates the callback URL specified by the app by matching it with one of the values. You must separate each callback URL with line breaks. To enter a new line programmatically, use the `\r` line break character.

Here's an example of a ConnectedApp component with multiple callback URLs.

```
<?xml version="1.0" encoding="UTF-8"?>
<ConnectedApp xmlns="http://soap.sforce.com/2006/04/metadata">
 <contactEmail>example@salesforce.com</contactEmail>
 <label>MyConnectedApp</label>
 <oauthConfig>
 <callbackUrl>https://example.com/callback1
https://example.com/callback2
https://example.com/callback3</callbackUrl>
 <consumerKey>3MVG9AOp4kbriZOcnmoLmTrguy9ryzcLbBjoNY...</consumerKey>
 <isAdminApproved>false</isAdminApproved>
 <isConsumerSecretOptional>false</isConsumerSecretOptional>
 <isIntrospectAllTokens>false</isIntrospectAllTokens>
 <isSecretRequiredForRefreshToken>true</isSecretRequiredForRefreshToken>
 <scopes>Full</scopes>
 <scopes>RefreshToken</scopes>
 </oauthConfig>
 <oauthPolicy>
 <ipRelaxation>ENFORCE</ipRelaxation>
 <refreshTokenPolicy>infinite</refreshTokenPolicy>
 </oauthPolicy>
</ConnectedApp>
```

The following is an example package manifest used to deploy or retrieve the ConnectedApp metadata for an organization.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PortalTestApp</members>
        <name>ConnectedApp</name>
    </types>
    <version>29.0</version>
</Package>
```

## Usage

If you're constructing a SAML-enabled connected app using Metadata API, and must set the `IdP-Initiated Login URL` for your service provider, you have two options:

You can use the service provider app ID with the `app` parameter in the following format. This value is displayed in the Salesforce user interface. From Setup, enter `Connected Apps` in the Quick Find box, then select **Connected Apps**, then click the name of the connected app to see its detail page.

```
https://<Salesforce_base_URL>/idp/login?app=<app_id>
```

Or, if you're configuring the connected app using Metadata API only, you can use the `apiName` parameter of the service provider app in the following format. The `apiName` parameter is the `fullName` inherited from the Metadata type.

```
https://<Salesforce_base_URL>/idp/login?apiName=<fullName>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

