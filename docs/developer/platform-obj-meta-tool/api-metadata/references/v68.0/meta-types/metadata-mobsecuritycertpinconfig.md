---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff2cd8ffed2ca747cc1333a008c7a6e025084f54e91b40bbd190e792c34d31ec
title: MobSecurityCertPinConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-mobsecuritycertpinconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobsecuritycertpinconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0ede760cfb5a8ec3e54e1a84c45a70ddf02cdf1acdcf4ff7a76a9ab4e473476
products:
  - Salesforce Platform
---
# MobSecurityCertPinConfig

Represents the authentication server certificate pin configuration on the Salesforce mobile app with Enhanced Mobile Security.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MobSecurityCertPinConfig components have the suffix `.mobSecurityCertPinConfig` and are stored in the `mobSecurityCertPinConfigs` folder.

## Version

Introduced in API version 53.0.

## Special Access Rules

The Enhanced Mobile App Security add-on subscription and the Enforce Enhanced Mobile App Security user permission are required to use this metadata type.

## Fields

### certificateHash

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique identifier for the certificate.

### domainName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the domain for the server that you want to pin the certificate to. For example, `https://MyDomainName.my.salesforce.com`.

### isEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether authentication server certificate pinning is enabled. The default value is `false`, which means that certificate pinning is disabled.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type. The default value is `false`.

### isSubdomainIncluded

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether subdomains use the same certificate pinning configuration as the specified `domainName`. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. ​A user-friendly name for MobSecurityCertPinConfig, which is defined when the MobSecurityCertPinConfig component is created.

### mobilePlatform

- **Type:** MobileSecurityMobilePlatform (enumeration of type string)
- **Required:** No
- **Description:** The mobile operating system.

Values are:
- **Possible values:**
  - **Android**
  - **iOS**

### mobileSecurityAssignment

- **Type:** string
- **Required:** No
- **Description:** The name of the mobile security assignment associated with the mobile security policy. See [MobileSecurityAssignment](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobilesecurityassignment.md).

### severityLevel

- **Type:** MobileSecurityPolicySeverityLevel (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The severity level of the mobile security policy.

Values are:
- **Possible values:**
  - **Critical** — Wipes app data and logs user out
  - **Error** — Blocks access to the app until the issue is resolved, but doesn’t log user out
  - **Info** — Blocks prohibited action or logs user action and informs user
  - **Warn** — Notifies the user of the violation and recommends how to resolve, but user is able to continue using the app

### type

- **Type:** MobileSecurityCertPinType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of pin.

Values are:
- **Possible values:**
  - **AuthServer**
  - **Resource**

## Declarative Metadata Sample Definition

The following is an example of a MobSecurityCertPinConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MobileSecurityCertPinConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <certificateHash>AaBbCcDdEeFfGg</certificateHash>
    <domainName>login.salesforce.com</domainName>
    <isEnabled>true</isEnabled>
    <isProtected>false</isProtected>
    <masterLabel>AuthenticationServerCertificatePinning</masterLabel>
    <mobilePlatform>Android</mobilePlatform>
    <mobileSecurityAssignment>MyMobileSecurityAssignment</mobileSecurityAssignment>
    <severityLevel>info</severityLevel>
    <type>AuthServer</type>
</MobileSecurityCertPinConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MobileSecurityCertPinConfig</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

