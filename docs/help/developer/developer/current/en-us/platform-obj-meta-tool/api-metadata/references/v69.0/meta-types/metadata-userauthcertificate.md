---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2dcb07107478fccb6d0300d8a553c0b1fb8a72360df78e43b37673e2259feed
title: UserAuthCertificate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-userauthcertificate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-userauthcertificate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae76b14784c37184c3fd771ed67dbc54d8414146e50d27b64ef5d04a00aec1b7
products:
  - Salesforce Platform
---
# UserAuthCertificate

Represents a PEM-encoded user certificate. These certificates are associated with a user, and externally uploaded. The uploaded certificate is used to authenticate the user.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

UserAuthCertificate components have the suffix `.userAuthCertificate` and are stored in the `userAuthCertificates` folder.

## Version

Introduced in API version 50.0.

## Fields

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required: The name of the certificate with an underscore between words.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### expirationDate

- **Type:** dateTime
- **Required:** No
- **Description:** Required. The date on which the certificate expires.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name that you create for the certificate. Limited to 64 characters.

### serialNumber

- **Type:** string
- **Required:** Yes
- **Description:** Required. The serial number for the certificate.

### user

- **Type:** string
- **Required:** Yes
- **Description:** Required: The user’s name.

## Declarative Metadata Sample Definition

The following is an example of a UserAuthCertificate component.

```
<UserAuthCertificate xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <content xsi:nil="true"/>
    <developerName>ND_user_cert</developerName>
    <expirationDate>2030-10-01T08:30:00.000Z</expirationDate>
    <masterLabel>ND user cert</masterLabel>
    <serialNumber>1401</serialNumber>
    <user>005RM000001Zn1E</user>
</UserAuthCertificate>
```

The following is an example `package.xml` that references the previous definition.

```
Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>UserAuthCertificate</name>
    </types>
    <version>50.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

