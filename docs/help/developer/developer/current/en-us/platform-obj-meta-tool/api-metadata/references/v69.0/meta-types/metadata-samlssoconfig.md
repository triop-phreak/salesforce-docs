---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57da59931825d29ed1d004ee78908c0ae91522bc2f395821128cea8a87a5f530
title: SamlSsoConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-samlssoconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-samlssoconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37738329c268d13f2c25e0bec85793be210816ed0653f45cea306f456d161bff
products:
  - Salesforce Platform
---
# SamlSsoConfig

Represents a SAML Single Sign-On configuration. Single sign-on (SSO) is an authentication method that enables users to access multiple applications with one login and one set of credentials. For example, after users log in to your org, they can automatically access all apps from the App Launcher. You can set up your Salesforce org to trust a third-party identity provider to authenticate users. Or you can configure a third-party app to rely on your org for authentication.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SamlSsoConfig components have the suffix `.samlssoconfig` and are stored in the `samlssoconfigs` folder.

## Version

Introduced in API version 28.0.

## Special Access Rules

As of Summer ’20 and later, only users with the View Setup and Configuration permission or both the Customize Application and Modify All Data permissions can access this type.

## Fields

### attributeName

- **Type:** string
- **Required:** No
- **Description:** The name of the identity provider’s application. Get this name from your identity provider.

### attributeNameIdFormat

- **Type:** string
- **Required:** No
- **Description:** For SAML 2.0, only and when `identityLocation` is set to `Attribute`. Possible values include `unspecified`, `emailAddress`, or `persistent`. All legal values can be found in the “Name Identifier Format Identifiers” section of the [Assertions and Protocols SAML 2.0 specification](http://docs.oasis-open.org/security/saml/v2.0/saml-core-2.0-os.pdf).

### decryptionCertificate

- **Type:** string
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** The name of the certificate to use for decrypting incoming SAML assertions. This certificate is saved in the organization’s Certificate and Key Management list.

### errorUrl

- **Type:** string
- **Required:** No
- **Description:** When there's an error during login, specify the URL of the page where users are directed. It must be publicly accessible, such as a public site Visualforce page. The URL can be absolute or relative.

### executionUserId

- **Type:** string
- **Required:** No
- **Description:** The user that runs the Apex handler class. The user must have the Manage Users permission. If you specify a SAML JIT handler class, a user is required.

### identityLocation

- **Type:** SamlIdentityLocationType (enumeration of type string)
- **Required:** Yes
- **Description:** The location in the assertion where a user is identified.
- **Possible values:**
  - **SubjectNameId** — The identity is in the `<Subject>` statement of the assertion.
  - **Attribute** — The identity is specified in an `<AttributeValue>`, located in the `<Attribute>` of the assertion.

### identityMapping

- **Type:** SamlIdentityType (enumeration of type string)
- **Required:** Yes
- **Description:** The identifier the service provider uses for the user during Just-in-Time user provisioning.
- **Possible values:**
  - **Username** — The user’s Salesforce username.
  - **FederationId** — The federation ID from the user object; the identifier used by the service provider for the user.
  - **UserId** — The user ID from the user’s Salesforce organization.

### issuer

- **Type:** string
- **Required:** Yes
- **Description:** The identification string for the Identity Provider.

### loginUrl

- **Type:** string
- **Required:** No
- **Description:** For SAML 2.0 only: The URL where Salesforce sends a SAML request to start the login sequence.

### logoutUrl

- **Type:** string
- **Required:** No
- **Description:** For SAML 2.0 only: The URL to direct the user to when they click the Logout link. The default is `https://salesforce.com`.

### name

- **Type:** string
- **Required:** Yes
- **Description:** The unique name used by the API and managed packages. The name must begin with a letter and use only alphanumeric characters and underscores. The name cannot end with an underscore or have two consecutive underscores.

### oauthTokenEndpoint

- **Type:** string
- **Required:** No
- **Description:** For SAML 2.0 only: The ACS URL used with enabling Salesforce as an identity provider in the web single sign-on OAuth assertion flow.

### redirectBinding

- **Type:** boolean (enumeration of type string)
- **Required:** No
- **Description:** Choose the binding mechanism your identity provider requests for your SAML messages. Values are:
- **Possible values:**
  - **HTTP POST** — HTTP POST binding sends SAML messages using base64-encoded HTML forms.
  - **HTTP Redirect** — HTTP Redirect binding sends base64-encoded and URL-encoded SAML messages within URL parameters.

### requestSignatureMethod

- **Type:** string
- **Required:** No
- **Description:** The method that’s used to sign the SAML request. Valid values are `RSA-SHA1` and `RSA-SHA256`.

### requestSigningCertId

- **Type:** string
- **Required:** No
- **Description:** The 18-digit ID for the certificate used to generate the signature on a SAML request to the identity provider. The certificate is saved in the Certificate and Key Management page in Setup.

### salesforceLoginUrl

- **Type:** string
- **Required:** No
- **Description:** The URL associated with login for the web single sign-on flow.

**note:** When encryption is enabled, the URL has a parameter containing the ID of the SAML configuration, `sc= `samlSsoConfigId`` . For example, `https://mycompany.my.salesforce.com?sc=0LEB0000000CCC` . This change applies to API Version 47.0 and later.

### samlEntityId

- **Type:** string
- **Required:** Yes
- **Description:** The issuer in SAML requests generated by Salesforce, and is also the expected audience of any inbound SAML Responses. Salesforce recommends that you use your My Domain login URL.

### samlJitHandlerId

- **Type:** string
- **Required:** No
- **Description:** The name of an existing Apex class that implements the `Auth.SamlJitHandler` interface.

### samlVersion

- **Type:** SamlType (enumeration of type string)
- **Required:** Yes
- **Description:** The SAML version in use.
- **Possible values:**
  - **SAML1_1** — SAML 1.1
  - **SAML2_0** — SAML 2.0

### singleLogoutBinding

- **Type:** SamlSpSLOBinding (enumeration of type string)
- **Required:** No
- **Description:** The HTTP binding type. This value determines where to put the LogoutRequest or LogoutResponse in the SAML request during single logout (SLO). The value is base64 encoded.
- **Possible values:**
  - **RedirectBinding** — Sent in the query string, deflated.
  - **PostBinding** — Sent in the POST body, not deflated.

### singleLogoutUrl

- **Type:** string
- **Required:** No
- **Description:** The SAML single logout endpoint. This URL is the endpoint where Salesforce sends LogoutRequests (when Salesforce initiates a logout), or LogoutResponses (when the identity provider initiates a logout).

### useConfigRequestMethod

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, applies the selected Request Signature Method (RSM) during single logout. If `false`, the default RSM (RSA-SHA1) is applied.

### userProvisioning

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, Just-in-Time user provisioning is enabled, which creates users the first time they log in. Specify `Federation ID` for the `identityMapping` value to use this feature.

### useSameDigestAlgoForSigning

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** If `true`, uses a digest algorithm based on the selected Request Signature Method (RSM). For example, if the selected RSM is `RSA-SHA256`, the digest algorithm is set to `SHA-256`.

If `false`, uses the default digest algorithm (`SHA-1`), regardless of the selected RSM.

You can edit this field only for legacy SAML configurations created before Spring ’22. For configurations created after Spring ’22, this field is `true` by default.

### validationCert

- **Type:** string
- **Required:** Yes
- **Description:** The certificate used to validate the request. Get this certificate from your identity provider.

## Declarative Metadata Sample Definition

The following is an example of a SamlSsoConfig component. The validation certificate string has been truncated for readability.

```
<?xml version="1.0" encoding="UTF-8"?>
<SamlSsoConfig xmlns="http://soap.sforce.com/2006/04/metadata">
  <identityLocation>SubjectNameId</identityLocation>
  <identityMapping>FederationId</identityMapping>
  <issuer>https://my-idp.my.salesforce.com</issuer>
  <loginUrl>
    https://my-idp.my.salesforce.com/idp/endpoint/HttpRedirect
  </loginUrl>
  <logoutUrl>https://www.salesforce.com</logoutUrl>
  <name>SomeCompany</name>
  <oauthTokenEndpoint>
    https://login.salesforce.com/services/oauth2/token?so=00DD0000000
  </oauthTokenEndpoint>
  <redirectBinding>true</redirectBinding>
  <requestSignatureMethod>RSA-SHA1</requestSignatureMethod>
  <salesforceLoginUrl>
    https://login.salesforce.com?so=00DD0000000JxeI
  </salesforceLoginUrl>
  <samlEntityId>
    https://saml.salesforce.com/customPath
  </samlEntityId>
  <samlVersion>SAML2_0</samlVersion>
  <useConfigRequestMethod>true</useConfigRequestMethod>
  <userProvisioning>false</userProvisioning>
  <validationCert>
    MIIEojCCA4qgAwIBAgIOATtxsoBFAAAAAD4...
  </validationCert>
</SamlSsoConfig>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

