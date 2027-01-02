---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 277bd656d45c56529928ad76bb30ebd3867055656fd15cf52198d93b011604bb
title: ActivationPlatformField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-activationplatformfield.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-activationplatformfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c99233b2a8ffbd7eecb35125b7e4e0b9dda30edf5d0e28c4bd131bdfeb84119
products:
  - Salesforce Platform
---

# ActivationPlatformField

Represents the information about the fields used in ActivationPlatform.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActivationPlatformField components have the suffix `.activationPlatformField` and are stored in the `activationPlatformFields` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### activationPlatform

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Reference to the ActivationPlatform metadata type.

### helpText

- **Type:** string
- **Required:** No
- **Description:** Information about ActivationPlatformField.

### isHidden

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether ActivationPlatformField can be overridden by marketer (`false`) or not (`true`). The default is false. Field can’t be overridden by marketer when set to `true`.

### isRequired

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether this ActivationPlatformField is required (`true`) or not (`false`). The default is false.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the ActivationPlaformField.

### type

- **Type:** ActivationPlatformFieldDataType (enumeration of type string)
- **Required:** No
- **Description:** Represents the datatype of the field.

Valid value is:
- **Possible values:**
  - **Text**

## Declarative Metadata Sample Definition

The following is an example of an ActivationPlatformField component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ActivationPlatformField xmlns="http://soap.sforce.com/2006/04/metadata">
    <activationPlatform>APlatform</activationPlatform>
    <isHidden>false</isHidden>
    <isRequired>true</isRequired>
    <masterLabel>AccountId</masterLabel>
</ActivationPlatformField>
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
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

