---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d167b1dfaca007359143cd76711afe7b14a0f1db3f827b299b978eb2b941d9b5
title: StandardValueSetTranslation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-standardvaluesettranslation.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-standardvaluesettranslation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb7065543c89fd46380606e4345696b44dc64dea7d632a65d4e40384561aa550
products:
  - Salesforce Platform
---
# StandardValueSetTranslation

Contains details for a standard picklist translation. It returns a translated standard value set.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

StandardValueSetTranslation components have the suffix `.standardValueSetTranslation` and are stored in the `standardValueSetTranslations` folder.

Translations are stored in a file with a format of `ValueSetName-lang.standardValueSetTranslation`, where `ValueSetName` is the global value set’s name, and lang is the translation language.

## Version

Introduced in API version 38.0.

## Fields

### valueTranslation

- **Type:** [ValueTranslation[]](./metadata-globalvaluesettranslation.md#valuetranslation-type)
- **Required:** No
- **Description:** A list of values from global value sets to be translated.

## Declarative Metadata Sample Definition

The following is an example of a StandardValueSetTranslation component. When a value isn’t translated, its translation becomes a comment that’s paired with its label.

```
<?xml version="1.0" encoding="UTF-8"?>
<StandardValueSetTranslation xmlns="http://soap.sforce.com/2006/04/metadata">
    <valueTranslation>
        <masterLabel>Cold</masterLabel>
        <translation><!-- Cold --></translation>
    </valueTranslation>
    <valueTranslation>
        <masterLabel>Hot</masterLabel>
        <translation><!-- Hot --></translation>
    </valueTranslation>
    <valueTranslation>
        <masterLabel>Warm</masterLabel>
        <translation><!-- Warm --></translation>
    </valueTranslation>
</StandardValueSetTranslation>
```

The following is an example `package.xml` that references the StandardValueSetTranslation definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
        <types>
        <members>AccountRating-fr</members>
        <name>StandardValueSetTranslation</name>
    </types>
    <version>38.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

