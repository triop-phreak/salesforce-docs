---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30f46b90b2157c77bec21153d44ed46a8bc66c3a62cf5530eaba0ea8a540acf1
title: ExtlClntAppOauthConfigurablePolicies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntappoauthconfigurablepolicies.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappoauthconfigurablepolicies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8271ecf8fdc7cc75c86aefe505f4c9d9f45e8cccb8a3ed9bc33f7517ccd93718
products:
  - Salesforce Platform
---

# ExtlClntAppOauthConfigurablePolicies

Represents the policies configured by the admin for an OAuth-enabled external client app.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppOauthConfigurablePolicies components have the suffix `.ecaOauthPlcy` and are stored in the `extlClntAppOauthPolicies` folder.

## Version

Introduced in API version 59.0.

## Special Access Rules

The View all External Client Apps, view their settings, and edit their policies user permission is required for users with admin roles to configure OAuth policies.

## Fields

### apexHandler

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Name of the Apex handler.

### clientCredentialsFlowUser

- **Type:** string
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** The execution user for the OAuth 2.0 client credentials flow. Salesforce returns access tokens on behalf of this user. This user must have the API Only permission.

### commaSeparatedCustomScopes

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Custom scope names in a comma-separated list.

### commaSeparatedPermissionSet

- **Type:** string
- **Required:** No
- **Description:** Permission set IDs in a comma-separated list. This field or commaSeparatedProfile is used when permittedUsersPolicyType is set to AdminApprovedPreAuthorized.

### commaSeparatedProfile

- **Type:** string
- **Required:** No
- **Description:** Profiles in a comma-separated list. This field or commaSeparatedPermissionSet is used when permittedUsersPolicyType is set to AdminApprovedPreAuthorized.

### customAttributes

- **Type:** [ExtlClntAppOauthPoliciesAttribute[]](#extlclntappoauthpoliciesattribute-type)
- **Required:** No
- **Description:** Unique attributes to be included as admin defaults. The maximum number accepted is 128. Each custom attribute must have a unique key and use an available field.

### executeHandlerAs

- **Type:** string
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Username of the Apex handler's execution user.

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the external client app associated with this OAuth policies file.

### guestJwtSessionTimeoutType

- **Type:** JWTSessionTimeoutType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Specifies how the JWT-based access token timeout is defined for guest users.
- **Possible values:**
  - **UserSession** — Salesforce uses the value from the `sessionTimeout` field in the [ProfileSessionSetting](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profilesessionsetting.md) type for the [Experience Cloud guest user profile](https://help.salesforce.com/s/articleView?id=platform.rss_config_guest_user_profile.htm).

If there's no profile session timeout for the user, Salesforce uses the `sessionTimeout` value from the [SessionSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-securitysettings.md) type.

If both are defined, Salesforce defaults to the profile session timeout.
  - **Custom** — Salesforce uses the value from the `guestJwtTimeout` field.

### guestJwtTimeout

- **Type:** int (enumeration of type string)
- **Required:** No
- **Description:** If `guestJwtSessionTimeoutType` is set to `Custom`, this field defines the amount of time before a JWT-based access token issued to a guest user expires. Values are in minutes.

These values are available in API version 61.0 and later.

These values are available in API version 65.0 and later.

If `guestJwtSessionTimeoutType` is set to `UserSession`, omit this field.
- **Possible values:**
  - **1** — 1 Minute
  - **5** — 5 Minutes
  - **10** — 10 Minutes
  - **15** — 15 Minutes
  - **30** — 30 Minutes
  - **60** — 1 Hour
  - **90** — 90 Minutes
  - **120** — 2 Hours
  - **240** — 4 Hours
  - **480** — 8 Hours
  - **720** — 12 Hours

### ipRelaxationPolicyType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The policy that determines IP restrictions.

Values are:
- **Possible values:**
  - **Enforce**
  - **Bypass**
  - **Bypass_2factor**
  - **Enforce_RelaxRefresh**

### isClientCredentialsFlowEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If `true`, the client credentials flow is enabled. The default value is `false`.

### isGuestCodeCredFlowEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** If `true`, the external client app can use the guest user variation of the Authorization Code and Credentials Flow. To use this flow variation, the external client app must also be configured to issue JWT-based access tokens. The default value is `false`.

### isNamedUserJwtEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Deprecated.

### isTokenExchangeFlowEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** If `true`**true**, the token exchange flow is enabled. The default value is `false`.

### label

- **Type:** string
- **Required:** No
- **Description:** The OAuth policies name for the external client app.

### namedUserJwtSessionTimeoutType

- **Type:** JWTSessionTimeoutType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Specifies how the JWT-based access token timeout is defined for named users.
- **Possible values:**
  - **UserSession** — Salesforce uses the value from the `sessionTimeout` field in the [ProfileSessionSetting](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profilesessionsetting.md) type for the named user's profile.

If there's no profile session timeout for the user, Salesforce uses the `sessionTimeout` value from the [SessionSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-securitysettings.md) type.

If both are defined, Salesforce defaults to the profile session timeout.
  - **Custom** — Salesforce uses the value from the `namedUserJwtTimeout` field.

### namedUserJwtTimeout

- **Type:** int (enumeration of type string)
- **Required:** No
- **Description:** If `namedUserJwtSessionTimeoutType` is set to `Custom`, the amount of time before a JWT-based access token issued to a named user expires. Values are in minutes.

These values are available in API version 61.0 and later.

These values are available in API version 65.0 and later.
- **Possible values:**
  - **1** — 1 Minute
  - **5** — 5 Minutes
  - **10** — 10 Minutes
  - **15** — 15 Minutes
  - **30** — 30 Minutes
  - **60** — 1 Hour
  - **90** — 90 Minutes
  - **120** — 2 Hours
  - **240** — 4 Hours
  - **480** — 8 Hours
  - **720** — 12 Hours

### permittedUsersPolicyType

- **Type:** PermittedUsersPolicyType (enumeration of type string)
- **Required:** No
- **Description:** The policy that determines which users are allowed in the external client app.

Values are:
- **Possible values:**
  - **AdminApprovedPreAuthorized**
  - **AllSelfAuthorized**

### policyAction

- **Type:** PolicyAction (enumeration of type string)
- **Required:** No
- **Description:** Requires users to verify their identity with two-factor authentication when they log in to the external client app. Use `RaiseSessionLevel` along with `requiredSessionLevel` to determine the security posture.

Values are:
- **Possible values:**
  - **Block**
  - **RaiseSessionLevel**

### refreshTokenPolicyType

- **Type:** RefreshTokenPolicyType (enumeration of type string)
- **Required:** No
- **Description:** The type of policy that determines when a token must be refreshed.

Values are:
- **Possible values:**
  - **Infinite**
  - **SpecificInactivity**
  - **SpecificLifetime**
  - **Zero**

### refreshTokenValidityPeriod

- **Type:** int
- **Required:** No
- **Description:** The number of units of measure used to specify validity when refresh token policy type is set to `SpecificInactivity` or `SpecificLifetime`.

### refreshTokenValidityUnit

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The unit of measurement that is used to specify validity when refresh token policy type is set to `SpecificInactivity` or `SpecificLifetime`.

Values are:
- **Possible values:**
  - **Days**
  - **Hours**
  - **Months**

### requiredSessionLevel

- **Type:** [SessionSecurityLevel (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profilesessionsetting.md#sessionsecuritylevel-type)
- **Required:** No
- **Description:** Defines the security posture.

Values are:
- **Possible values:**
  - **HIGH_ASSURANCE**
  - **LOW**
  - **STANDARD**

### sessionTimeoutInMinutes

- **Type:** int
- **Required:** No
- **Description:** Length of time the external client app’s session lasts. This field applies only if the app issues opaque tokens.

### singleLogoutUrl

- **Type:** string
- **Required:** No
- **Description:** URL where Salesforce sends a logout request when users log out of Salesforce.

### startUrl

- **Type:** string
- **Required:** No
- **Description:** URL where users are directed after they authenticate.

## ExtlClntAppOauthPoliciesAttribute Type

Represents admin-defined attributes that provide personal information to customize the external client app for a specific use case.

### Fields

#### formula

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The existing field that includes the desired information. For example, `Organization.Country`.

#### key

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A unique name for the attribute. For example, `country`.

## Declarative Metadata Sample Definition

This example shows an ExtlClntAppOauthConfigurablePolicies component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExtlClntAppOauthConfigurablePolicies xmlns="http://soap.sforce.com/2006/04/metadata">
    <externalClientApplication>myeca</externalClientApplication>
    <label>myecapolicy</label>
    <apexHandler>MyEcaOauthApexHandler</apexHandler>
    <executeHandlerAs>admin@example.org</executeHandlerAs>
    <refreshTokenPolicyType>SpecificLifetime</refreshTokenPolicyType>
    <refreshTokenValidityPeriod>1</refreshTokenValidityPeriod>
    <refreshTokenValidityUnit>Days</refreshTokenValidityUnit>
    <ipRelaxationPolicyType>Enforce</ipRelaxationPolicyType>
    <permittedUsersPolicyType>AdminApprovedPreAuthorized</permittedUsersPolicyType>
    <commaSeparatedPermissionSet>PermSetExample</commaSeparatedPermissionSet>
    <commaSeparatedCustomScopes>CustomScopeExample</commaSeparatedCustomScopes>
    <sessionTimeoutInMinutes>1</sessionTimeoutInMinutes>
    <requiredSessionLevel>HIGH_ASSURANCE</requiredSessionLevel>
    <policyAction>RaiseSessionLevel</policyAction>
    <singleLogoutUrl>https://www.example.com</singleLogoutUrl>
    <startUrl>https://www.example.com</startUrl>
    <guestJwtSessionTimeoutType>UserSession</guestJwtSessionTimeoutType>
    <namedUserJwtSessionTimeoutType>Custom</namedUserJwtSessionTimeoutType>
    <namedUserJwtTimeout>10</namedUserJwtSessionTimeout>
</ExtlClntAppOauthConfigurablePolicies>
```

This example `package.xml` that references the previous definition.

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

