---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08fd50f100bd08e5c4b1cbf94bff123d57213977cda1c6bdbbb418e0943e8ade
title: ActvPlatformFieldValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-actvplatformfieldvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actvplatformfieldvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bdb1d42cb9cabf9fbc7bcad1d92ec8e04305e5d306c0a9dab9ff5caf9191a27
products:
  - Salesforce Platform
---

# ActvPlatformFieldValue

Represents the field values for the ActivationPlatformFields.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActvPlatformFieldValue components have the suffix `.actvPlatformFieldValue` and are stored in the `actvPlatformFieldValues` folder.

## Version

Introduced in API version 54.0.

## Fields

### activationPlatformField

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Reference to the ActivationPlatform metadata type.

### isDefault

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether the value is default (`true`) or not (`false`). The default is false. Picklist isn’t supported in API version 54.0

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the field.

### value

- **Type:** string
- **Required:** No
- **Description:** The value of `activationPlatformField`.

## Declarative Metadata Sample Definition

The following is an example of an ActvPlatformFieldValue component.

Field with no value:

```
<ActvPlatformFieldValue xmlns="http://soap.sforce.com/2006/04/metadata">
    <activationPlatformField>AccountIdField</activationPlatformField>
    <isDefault>true</isDefault>
    <masterLabel>AccountIdValue</masterLabel>
    <value>null</value>
</ActvPlatformFieldValue>
```

Field with value:

```
<ActvPlatformFieldValue xmlns="http://soap.sforce.com/2006/04/metadata">
    <activationPlatformField>AccountIdField</activationPlatformField>
    <isDefault>true</isDefault>
    <masterLabel>AccountIdValue</masterLabel>
    <value>1234</value>
</ActvPlatformFieldValue>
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
        <members>AccountIdField</members>
        <name>ActivationPlatformField</name>
    </types>
    <types>
        <members>AccountIdValue</members>
        <name>ActvPlatformFieldValue</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

