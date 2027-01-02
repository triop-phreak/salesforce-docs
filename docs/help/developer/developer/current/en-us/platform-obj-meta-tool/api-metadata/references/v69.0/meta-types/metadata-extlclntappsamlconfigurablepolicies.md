---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e48780d5c2194f27b08afb5b998e16727e1a2ae506e6e1b70bc908c63c8afcf
title: ExtlClntAppSamlConfigurablePolicies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-extlclntappsamlconfigurablepolicies.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappsamlconfigurablepolicies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30ce5618456f044e8cad0fb58d58c960928ad32d5d715ba1b90a0e71c97b760c
products:
  - Salesforce Platform
---

# ExtlClntAppSamlConfigurablePolicies

Represents SAML configuration policies for an external client app. Use this type to configure Salesforce as an identity provider for SAML single sign-on (SSO). In this type of SSO configuration, users log in to a third-party service provider, such as Google, using their Salesforce credentials.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppSamlConfigurablePolicies components have the suffix `.ecaSamlPlcy` and are stored in the `extlClntAppSamlConfigurablePolicies` folder.

## Version

Introduced in API version 63.0.

## Special Access Rules

To use the ExtlClntAppSamlConfigurablePolicies type, you must have the View all External Client Apps, view their settings, and edit their policies user permission.

This type must be related to a parent [ExternalClientApplication](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalclientapplication.md). Because external client apps with SAML configurations can't be packaged, the `distributionState` for the parent external client app must be set to `Local`.

The parent external client app must also have an associated [ExtlClntAppConfigurablePolicies](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappconfigurablepolicies.md) metadata type where the `isSamlPluginEnabled` field is set to `true`.

## Fields

### acsUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The assertion consumer service (ACS) URL from the third-party service provider. The ACS URL is the endpoint where the service provider receives SAML responses from Salesforce.

### certificate

- **Type:** string
- **Required:** No
- **Description:** A security certificate that the third-party service provider uses to sign SAML requests. Include this field only if your service provider signs SAML requests and you also want to use a [service provider-initiated SAML flow](https://help.salesforce.com/s/articleView?id=xcloud.identity_provider_about.htm&type=5).

If you include a certificate, Salesforce requires that all SAML requests from the service provider are signed. If you don't include a certificate, Salesforce accepts all SAML requests, whether or not they're signed.

### commaSeparatedPermissionSet

- **Type:** string
- **Required:** No
- **Description:** A comma-separated list of permission set IDs that defines the user permissions required for an end user to use the SAML SSO flow. The permission sets that you specify here apply to the entire app, not just its SAML configuration.

### commaSeparatedProfile

- **Type:** string
- **Required:** No
- **Description:** A comma-separated list of profile IDs that defines the profiles required for an end user to use the SAML SSO flow. Like permission sets, profiles define user permissions. The profiles that you specify here apply to the entire app, not just its SAML configuration. We recommend that you use permission sets to manage user permissions instead of profiles.

### customAttributes

- **Type:** [ExtlClntAppSamlConfigurablePoliciesAttribute[]](#extlclntappsamlconfigurablepoliciesattribute-type)
- **Required:** No
- **Description:** Custom attributes that you can use to send more information about the user in SAML responses. For example, send information about the user's country. The service provider can use the information to validate the user's identity.

### encryptionCertificate

- **Type:** string
- **Required:** No
- **Description:** A certificate that's used to encrypt SAML assertions that Salesforce sends to the service provider. Use an X.509 certificate that's saved in your Certificate and Key Management settings. To get the certificate, work with a certificate provider. If you include an `encryptionCertificate`, make sure that your service provider is configured to decrypt SAML assertions.

### encryptionType

- **Type:** ExtlClntAppSamlEncryptType (enumeration of type string)
- **Required:** No
- **Description:** If you include an `encryptionCertificate` to encrypt SAML assertions, the `encryptionType` field specifies the encryption method. When the service provider receives SAML assertions from Salesforce, it detects this method and decrypts it.

### entityUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The entity ID from the third-party service provider. The entity ID is a globally unique ID that Salesforce uses to recognize the service provider.

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required. The `label` for the parent ExternalClientApplication.

### issuer

- **Type:** string
- **Required:** No
- **Description:** Specifies the URI from which Salesforce sends SAML responses. The service provider uses this value to confirm that the response came from Salesforce. If you don't include this field, Salesforce uses your My Domain by default. Include this field to specify a different value, such as an Experience Cloud site URL.

### label

- **Type:** string
- **Required:** No
- **Description:** A name for your external client app SAML policies configuration.

### nameIdFormat

- **Type:** ExtlClntAppNameIdFormatType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the format of the user's SSO identifier (dictated by the value of the `subjectType` field) in SAML messages. So that the service provider can recognize the user, the name ID format that Salesforce uses for SAML responses must match the format that the service provider uses. Get this value from your service provider.

### signingAlgorithmType

- **Type:** ExtlClntAppSamlSignAlgoType (enumeration of type string)
- **Required:** No
- **Description:** The signing algorithm that Salesforce uses to secure SAML messages. The signing algorithm generates a signature by hashing the private key that's stored in the `certificate`. Salesforce includes this signature in the SAML response—in both the response body and in the SAML assertion. When the service provider receives SAML responses, it validates the signature. Salesforce also applies this algorithm to single logout requests and responses.

### singleLogoutBindingType

- **Type:** ExtlClntAppSamlBindingType (enumeration of type string)
- **Required:** No
- **Description:** The SAML HTTP binding type that the service provider uses when it initiates single logout. The binding type determines how the service provider transfers HTTP information to Salesforce. These values are valid.
- **Possible values:**
  - **PostBinding** — The service provider uses POST requests for single logout.
  - **RedirectBinding** — The service provider sends single logout requests through the browser via GET requests.

### singleLogoutUrl

- **Type:** string
- **Required:** No
- **Description:** The SAML single logout endpoint on the service provider. When Salesforce initiates single logout, it sends logout requests to this endpoint.

### startUrl

- **Type:** string
- **Required:** No
- **Description:** A URL where users are directed after they authenticate. For example, direct users to a specific page in the service provider app.

### subjectCustomAttribute

- **Type:** string
- **Required:** No
- **Description:** If the `subjectType` is `CustomAttribute`, specify which field you want to use to identify the user. Choose an existing field on the User object, or create a custom User field.

### subjectType

- **Type:** ExtlClntAppSamlSubjectType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the user's SSO identifier. These values are valid.
- **Possible values:**
  - **Username** — The user's Salesforce username.
  - **FederationId** — The user's federation ID, which maps to the `FederationIdentifier`—A field on the User object. The federation ID can be any value as long as both Salesforce and the service provider can recognize it. For example, get a value from the service provider and then specify it in Salesforce.
  - **UserId** — The user's 15-character Salesforce user ID.
  - **CustomAttribute** — An identifier that's taken from a custom field value. Specify the custom field in the `subjectCustomAttribute` field.
  - **PersistentId** — An opaque identifier that only Salesforce and the service provider recognize.

## ExtlClntAppSamlConfigurablePoliciesAttribute Type

Represents custom attributes that provide more information about the user. The attributes are included in SAML assertions in SAML responses that Salesforce sends to the service provider.

### Fields

#### formula

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A field that stores the user information that you want to send. Format the value as `$<object name>.<field>`.

For example: `$Organization.Country` to indicate the `Country` field on the Organization object.

#### key

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A unique name for the attribute to help you and the service provider recognize it in SAML responses.

## Declarative Metadata Sample Definition

The following is an example of an ExtlClntAppSamlConfigurablePolicies component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExtlClntAppSamlConfigurablePolicies xmlns="http://soap.sforce.com/2006/04/metadata">
    <acsUrl>https://www.<serviceprovideracsurl>.com</acsUrl>
    <entityUrl>https://www.<serviceproviderentityid>.com</entityUrl>
    <externalClientApplication>mySamlEca</externalClientApplication>
    <issuer>https://mydomainname.my.salesforce.com</issuer>
    <label>myeca_samlpolicies</label>
    <nameIdFormat>Unspecified</nameIdFormat>
    <singleLogoutUrl>https://www.<serviceprovidersinglelogouturl>.com</singleLogoutUrl>
    <singleLogoutBindingType>RedirectBinding</singleLogoutBindingType>
    <subjectType>CustomAttribute</subjectType>
    <subjectCustomAttribute>MyCustomField</subjectCustomAttribute>
    <certificate>MIIDzDCCArQCCQCFaZKGsGqZ...</certificate>
    <encryptionCertificate>MIIDzDCCArQCCQCFaZKGsGqZ...</encryptionCertificate>
    <encryptionType>AES_128</encryptionType>
    <signingAlgorithmType>SHA1</signingAlgorithmType>
    <customAttributes>
        <key>User Firstname</key>
        <formula>$User.FirstName</formula>
    </customAttributes>
    <customAttributes>
        <key>User Country</key>
        <formula>$User.Country</formula>
    </customAttributes>
</ExtlClntAppSamlConfigurablePolicies>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExternalClientApplication</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppConfigurablePolicies</name>
    </types>
    <types>
        <members>*</members>
        <name>ExtlClntAppSamlConfigurablePolicies</name>
    </types>
    <version>63.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

