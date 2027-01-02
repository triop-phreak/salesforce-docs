---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f83a5df43afa98c36403560a38dfd2dc02e9a2720d21bda0fa482d9effdb65fc
title: PublicKeyCertificate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-publickeycertificate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-publickeycertificate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34f9eea06973d348cbef9e33856c4b9f5990d767026984d2d93706df871c6f58
products:
  - Salesforce Platform
---
# PublicKeyCertificate

Represents the public key certificate. On this entity we store a public certificate or a JSON web key, which is used to validate the customer-provided JWT.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PublicKeyCertificate components have the suffix `.PublicKeyCertificate` and are stored in the `PublicKeyCertificate` folder.

## Version

Introduced in API version 62.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the public key certificate.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the public key certificate is active (true) or inactive (false). The default value is false.

### jsonWebKey

- **Type:** string
- **Required:** No
- **Description:** Represents a public cryptographic key that can be used to verify the validity of a token.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the public key certificate.

## Declarative Metadata Sample Definition

The following is an example of a PublicKeyCertificate component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PublicKeyCertificate xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>pck1</masterLabel>
    <isActive>true</isActive>
    <description>This is my description for a test PublicKeyCertificate</description>
    <jsonWebKey>
{
  "kid":"123456",
  "alg":"RS256",
  "use":"sig",
  "kty":"RSA",
  "x5c":["<Your public certificate>"],
  "y":"y",
  "n":"<Base64-encoded modulus>",
  "e":"<Base64-encoded public exponent>",
  "crv":"crv",
  "d":"d",
  "k":"k"
}
    </jsonWebKey>
</PublicKeyCertificate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<!--
  ~ Copyright 2024 salesforce.com, inc.
  ~ All Rights Reserved
  ~ Company Confidential
  -->

<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PublicKeyCertificate</name>
    </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

