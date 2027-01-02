---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97c7c9b15ab4b87104d9e5ae590becc12716689bd2c2b741005517b3ed7a3bc5
title: NetworkAuthApiSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-networkauthapisettings.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkauthapisettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1e665a6ca7686f37cd38abc64adf1b6ee438f6b5dcadfb2af03e3c77e63a05d
products:
  - Salesforce Platform
---
# NetworkAuthApiSettings

Represents the settings that control enablement, access, and security for the Headless Registration Flow, Headless Forgot Password Flow, Headless Passwordless Login Flow, and their associated APIs.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Headless identity features are set up via Experience Cloud sites. You must have an Experience Cloud site to access Headless Identity APIs and store users, even if users never interact with the site directly.

## Fields

### CustomOtpDeliveryHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** This field is a relationship field.

The ID of a custom one-time password (OTP) delivery handler that implements the `Auth.CustomOneTimePasswordDeliveryHandler` interface.
- **Relationship name:** CustomOtpDeliveryHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### DoesForgotPasswordRequireAuth

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether authentication is required to access Headless Forgot Password API when a password reset is requested. If `true`, an access token issued to an internal integration user in your initial POST request to the `/services/auth/headless/forgot_password` endpoint is required. The access token must include the `forgot_password` scope.

The default value is `false`.
- **Default value:** false

### DoesPasswordLoginRequireAuth

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Determines whether reCAPTCHA is required for headless username-password login that uses the OAuth 2.0 for First-Party Applications draft protocol.
- **Default value:** false

### DoesPwdlessLoginRequireAuth

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Determines whether authentication is required to access Headless Passwordless Login API when user information is submitted to Salesforce. If `true`, an access token issued to an internal integration user is required in your initial POST request to the `/services/auth/headless/init/passwordless/login` endpoint. The access token must include the `pwdless_login_api` scope.

The default value is `false`.

### DoesRegistrationRequireAuth

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether authentication is required to access Headless Registration API when user registration information is submitted to Salesforce. If `true`, an access token issued to an internal integration user in your initial POST request to the `/services/auth/headless/init/registration` endpoint is required. The access token must include the `user_registration_api` scope.

The default value is `false`.
- **Default value:** false

### HeadlessDiscoveryExecutionUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** This field is a relationship field.

The ID of an integration user account to run a headless user discovery Apex handler.
- **Relationship name:** HeadlessDiscoveryExecutionUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### HeadlessDiscoveryHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** This field is a relationship field.

The ID of an Apex class that implements the `Auth.HeadlessUserDiscoveryHandler` interface.
- **Relationship name:** HeadlessDiscoveryHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### IsFirstPartyAppsAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Determines whether the Experience Cloud site can use headless identity flows that use the OAuth 2.0 for First-Party Applications draft protocol.
- **Default value:** false

### IsForgotPwdAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether the Headless Forgot Password Flow is enabled.

The default value is `false`.
- **Default value:** false

### IsForgotPwdEmailTemplateAllowlistingEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Determines whether email template allowlisting is enabled for the Headless Registration Flow, Headless Passwordless Login Flow, and Headless Forgot Password Flow. If `true`, the initial request to the headless API must include an `emailtemplate` parameter that contains only allowlisted email templates.

The default value is `false`.
- **Default value:** false

### IsHeadlessUserRegistrationAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether the Headless Registration Flow is enabled.

The default value is `false`.
- **Default value:** false

### IsPwdlessLoginAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Determines whether the Headless Passwordless Login Flow is enabled (`true`) or not (`false`).

The flow is disabled by default.
- **Default value:** false

### IsRecaptchaRequiredForgotPwd

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether a reCAPTCHA token is required to access Headless Forgot Password API when a password reset is requested. If `true`, a reCAPTCHA token is required in your initial POST request to the `/services/auth/headless/forgot_password` endpoint.

The default value is `false`.
- **Default value:** false

### IsRecaptchaRequiredPwdlessLogin

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Determines whether a reCAPTCHA token is required to access Headless Passwordless Login API when user information is submitted to Salesforce. If `true`, a reCAPTCHA token is required in your initial POST request to the `/services/auth/headless/init/passwordless/login` endpoint.

By default, a reCAPTCHA token isn’t required (`false`).
- **Default value:** false

### IsRecaptchaRequiredRgstr

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether a reCAPTCHA token is required to access Headless Registration API when user registration information is submitted to Salesforce. If `true`, a reCAPTCHA token is required in your initial POST request to the `/services/auth/headless/init/registration` endpoint.

The default value is `false`.
- **Default value:** false

### IsUniversalClientRgstrAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 60.0
- **Description:** Determines whether self-registration and passwordless login via Universal Registration API are enabled.

The default value is `false`.
- **Default value:** false

### IsUserDisambiguationAllowedForgotPwd

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 63.0
- **Description:** Determines whether the Headless Forgot Password Flow uses the headless user discovery Apex handler that's specified in the `HeadlessDiscoveryHandlerId` field. The handler enables users to reset their password with an identifier other than their username, such as an email address, phone number, or order number.

The default value is `false`.
- **Default value:** false

### IsUserDisambiguationAllowedUsernamePwd

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 63.0
- **Description:** Determines whether headless login flows use the headless user discovery Apex handler that's specified in the `HeadlessDiscoveryHandlerId` field. The handler enables users to log in with an identifier other than their username, such as an email address, phone number, or order number. This field applies to the Authorization Code and Credentials Flow and the OAuth 2.0 for First-Party Applications login flow.

The default value is `false`.
- **Default value:** false

### MaxPasswordResetAttempts

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of password reset attempts you allow for the Headless Forgot Password Flow before the user must request a new one-time password (OTP).
- **Default value:** 10

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of your Experience Cloud site. This ID is unique within your org.

This field is a relationship field.
- **Relationship name:** Network
- **Relationship type:** masterdetail
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### RecaptchaScoreThreshold

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The lowest reCAPTCHA score that is accepted before rejecting a request to access Headless Identity APIs. This value must be between 0.5 and 1. Scores closer to 0.5 are more likely to be bots, while scores closer to 1 are more likely to be valid users.

You must set a score threshold if `DoesForgotPasswordRequireAuth` or `DoesRegistrationRequireAuth` fields are set to `true`. reCAPTCHA settings apply to both the Headless Registration Flow and the Headless Forgot Password Flow.

Google issues a reCAPTCHA score only for reCAPTCHA v3 implementations. If you implement reCAPTCHA v2, this field doesn’t apply.

### RecaptchaSecretKey

- **Type:** encryptedstring
- **Properties:** Create, Nillable, Update
- **Description:** The reCAPTCHA secret key from your API key pair. You get the API key pair from Google when you set up reCAPTCHA. The secret key helps your app securely communicate with Google.

You must enter a secret key if `DoesForgotPasswordRequireAuth` or `DoesRegistrationRequireAuth` are set to `true`. reCAPTCHA settings apply to both the Headless Registration Flow and the Headless Forgot Password Flow.

### RegistrationExecutionUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who runs your headless registration Apex handler.

This field is a relationship field.
- **Relationship name:** RegistrationExecutionUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RegistrationHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of your headless registration Apex handler.

This field is a relationship field.
- **Relationship name:** RegistrationHandler
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### RegistrationUserDefaultProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the default profile that gets assigned to new users when they register.

This field is a relationship field.
- **Relationship name:** RegistrationUserDefaultProfile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

