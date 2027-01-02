---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a37dfd55bc7040db1c140047fa9a58a0143bf3a60cfeffc1c1d219db4e572bb
title: CustomLabels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customlabels.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customlabels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 574cccd7a50443d63fade60f514330df078f4f4c58d9b9782384ec2e7b52ba3e
products:
  - Salesforce Platform
---

# CustomLabels

The CustomLabels metadata type allows you to create custom labels that can be localized for use in different languages, countries, and currencies.

Custom labels are custom text values, up to 1,000 characters in length that can be accessed from Apex classes or Visualforce pages. For more information, see “Custom Labels” in Salesforce Help.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Master custom label values are stored in the `CustomLabels.labels` file. Translations for custom labels can be retrieved through [Translations](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-translations.md) in Metadata API. Translations are stored in files under the `translations` folder with the name format of `localeCode.translation`, where `localeCode` is the locale code of the translation language. The supported locale codes are listed in Language.

## Version

Introduced in API version 14.0.

## Fields

### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the custom label bundle.

Inherited from [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md), this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. See `createMetadata()` to see an example of this field specified for a call.

### labels

- **Type:** [CustomLabel[]](#customlabel-type)
- **Required:** No
- **Description:** A list of custom labels.

## CustomLabel Type

This metadata type represents a custom label.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### categories

- **Type:** string
- **Required:** No
- **Description:** A comma-separated list of categories for the label. This field can be used in filter criteria when creating custom label list views. Maximum of 255 characters.

#### fullName

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the custom label.

Inherited from [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md), this field is defined in the WSDL for this metadata type. It must be specified when creating, updating, or deleting. See `createMetadata()` to see an example of this field specified for a call.

#### language

- **Type:** string
- **Required:** Yes
- **Description:** Required. The language of the translated custom label.

#### protected

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this component is protected (`true`) or not (`false`). Protected components can’t be linked to or referenced by components created in the installing organization.

#### shortDescription

- **Type:** string
- **Required:** Yes
- **Description:** Required. An easily recognizable term to identify this custom label. This description is used in merge fields.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The translated custom label. Maximum of 1000 characters.

## Declarative Metadata Sample Definition

This is a sample XML definition of a custom label component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomLabels xmlns="http://soap.sforce.com/2006/04/metadata">
    <labels>
        <fullName>quoteManual</fullName>
        <value>This is a manual quote.</value>
        <language>en_US</language>
        <protected>false</protected>
        <shortDescription>Manual Quote</shortDescription>
    </labels>
    <labels>
        <fullName>quoteAuto</fullName>
        <value>This is an automatically generated quote.</value>
        <language>en_US</language>
        <protected>false</protected>
        <shortDescription>Automatic Quote</shortDescription>
    </labels>
</CustomLabels>
```

This is a sample manifest file for retrieving all custom labels in the organization by using the CustomLabels type.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyPkg</fullName>
    <types>
      <members>*</members>
      <name>CustomLabels</name>
    </types>
    <version>68.0</version>
</Package>
```

This is a sample manifest file for retrieving two custom labels by name. Notice it uses the CustomLabel singular type.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyPkg</fullName>
    <types>
      <members>quoteManual</members>
      <members>quoteAuto</members>
      <name>CustomLabel</name>
    </types>
    <version>68.0</version>
</Package>
```

## Usage

Use CustomLabels with the wildcard character (*) for members in the `package.xml` manifest file to retrieve all custom labels that are defined in your organization. CustomLabels doesn’t support retrieving one or more custom labels by name. To retrieve specific labels by name, use CustomLabel and specify the label names as members.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

## CustomLabels Limitation

Before you use the CustomLabels metadata type, understand the limitations of this feature. You can’t retrieve the CustomLabels metadata type with a namespace.

