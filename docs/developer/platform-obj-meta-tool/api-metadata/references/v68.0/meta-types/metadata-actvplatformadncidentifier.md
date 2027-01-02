---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 743af59e21e6ca46b40190fa8244cc669d553430d6fdf0f341d967a39244355d
title: ActvPlatformAdncIdentifier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-actvplatformadncidentifier.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actvplatformadncidentifier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7478cf261b647e3f149d564d09563f19c3864387ebc52bf813b7750a78fcb933
products:
  - Salesforce Platform
---
# ActvPlatformAdncIdentifier

Represents the information about the identifiers to be activated, such as Email, Phone, Mobile Advertiser (MAID) ID, and Over-the-top (OTT) ID.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActvPlatformAdncIdentifier components have the suffix `.actvPlatformAdncIdentifier` and are stored in the `actvPlatformAdncIdentifiers` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### activationPlatform

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Reference to the ActivationPlatform metadata type.Reference to ActivationPlatform.

### identifierHashMethod

- **Type:** ActivationPlatformIdentifierHashMethod (enumeration of type string)
- **Required:** No
- **Description:** The hash method of the identifier type. The supported hash method for Email and Phone is `SHA256`. The supported hash method for MAID and OTT is `NONE`.

### identifierType

- **Type:** ActivationPlatformIdentifierType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of identifier to be activated.
- **Possible values:**
  - **EMAIL**
  - **MAID**
  - **OTT**
  - **PHONE**

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the identifier.

## Declarative Metadata Sample Definition

The following is an example of an ActvPlatformAdncIdentifier component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ActvPlatformAdncIdentifier xmlns="http://soap.sforce.com/2006/04/metadata">
    <activationPlatform>APlatform</activationPlatform>
    <identifierHashMethod>SHA256</identifierHashMethod>
    <identifierType>EMAIL</identifierType>
    <masterLabel>EmailIdentifier</masterLabel>
</ActvPlatformAdncIdentifier>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyActivationPlatform</fullName>
    <types>
        <members>APlatform</members>
        <name>ActivationPlatform</name>
    </types>
    <types>
        <members>EmailIdentifier</members>
        <name>ActvPlatformAdncIdentifier</name>
    </types> 
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

