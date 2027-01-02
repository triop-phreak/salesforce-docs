---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15127b4b63d6ee795e1c9fa02ef2d7eca853866fd018debfbc7ce2223fa1d359
title: GlobalValueSetTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-globalvaluesettranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-globalvaluesettranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25806d31d53fa848d3852e89df014605f337893415f9b5fbd6fb835609ebfc2d
products:
  - Salesforce Platform
---

# GlobalValueSetTranslation

Contains details for a global value set translation. Global value sets are lists of values that can be shared by multiple custom picklist fields, optionally across objects.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

GlobalValueSetTranslation components have the suffix `.globalValueSetTranslation` and are stored in the `globalValueSetTranslations` folder.

Translations are stored in a file with a format of `ValueSetName-lang.globalValueSetTranslation`, where `ValueSetName` is the global value set’s name, and `lang` is the translation language.

## Version

Introduced in API version 38.0.

## Fields

### valueTranslation

- **Type:** [ValueTranslation[]](#valuetranslation-type)
- **Required:** No
- **Description:** The translated name of a value in a translated global value set. Each `valueTranslation` is paired with a `masterLabel`, which is the original (untranslated) name of the value.

## ValueTranslation Type

The original value name and the translated value name in a translated global value set.

### Fields

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The original (untranslated) name of a value in a global value set. Each `valueTranslation` has a `masterLabel` paired with its `translation`.

#### translation

- **Type:** string
- **Required:** No
- **Description:** The translated name of a value in a translated global value set.

## Declarative Metadata Sample Definition

This example shows a GlobalValueSetTranslation component. When a value isn’t translated, its translation becomes a comment that’s paired with its masterLabel.

```
<?xml version="1.0" encoding="UTF-8"?>
<GlobalValueSetTranslation xmlns="http://soap.sforce.com/2006/04/metadata">
    <valueTranslation>
        <masterLabel>Three</masterLabel>
        <translation>Trois</translation>
    </valueTranslation>
    <valueTranslation>
        <masterLabel>Four</masterLabel>
        <translation>Quatre</translation>
    </valueTranslation>
    <valueTranslation>
        <masterLabel>Five</masterLabel>
        <translation><!-- Five --></translation>
    </valueTranslation>
</GlobalValueSetTranslation>
```

This example is a `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
        <types>
        <members>Numbers-fr</members>
        <name>GlobalValueSetTranslation</name>
    </types>
    <version>38.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

