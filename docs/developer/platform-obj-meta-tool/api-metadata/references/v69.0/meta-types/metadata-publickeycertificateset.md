---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f1cdba9e19d6e89d5b483225bf6db6ac2a1a026670629808945dd66ec03c81
title: PublicKeyCertificateSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-publickeycertificateset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-publickeycertificateset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2d231c7c294c316a8c6120f06351272e0bfcc4616c09979a751d707a0c512fe
products:
  - Salesforce Platform
---
# PublicKeyCertificateSet

Represents a set of public certificate keys. On this entity we store a public certificates or JSON web keys.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PublicKeyCertificateSet components have the suffix `.PublicKeyCertificateSet` and are stored in the `PublicKeyCertificateSet` folder.

## Version

Introduced in API version 62.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the public key certificate set.

### jwksEndPoint

- **Type:** string
- **Required:** No
- **Description:** The URL of the HTTPS Server that returns the JWKS.

### jwtIssuer

- **Type:** string
- **Required:** No
- **Description:** The user, organization, or service that issued the JSON web token. This value is case-sensitive.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the public key certificate set.

### publicKeyCertificateSetKeys

- **Type:** [PublicKeyCertificateSetKey[]](#publickeycertificatesetkey-type)
- **Required:** No
- **Description:** A set of public certificate keys associated with the public key certificate set.

### type

- **Type:** PublicKeyCertificateSetType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Determines how the server's public key set is retrieved. The keys are represented in JWK format.

Values are:
- **Possible values:**
  - **JWKS** — Used to specify a certificate via the child Type PublicKeyCertificateSetKey.
  - **JWKS_URL** — Used to specify a certificate via the jwksEndPoint field on this Type.

## PublicKeyCertificateSetKey Type

Represents a set of public certificate keys associated with the public key certificate set.

### Fields

#### publicKeyCertificate

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The PublicKeyCertificate we want to reference.

## Declarative Metadata Sample Definition

The following is an example of a PublicKeyCertificateSet component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PublicKeyCertificateSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>pcks1</masterLabel>
    <description>This is my description for a PublicKeyCertificateSet</description>
    <type>JWKS</type>
    <jwtIssuer>example.com</jwtIssuer>
    <publicKeyCertificateSetKeys>
            <publicKeyCertificate>pck1</publicKeyCertificate>
    </publicKeyCertificateSetKeys>
</PublicKeyCertificateSet>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PublicKeyCertificate</name>
    </types>
    <types>
        <members>*</members>
        <name>PublicKeyCertificateSet</name>
    </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

