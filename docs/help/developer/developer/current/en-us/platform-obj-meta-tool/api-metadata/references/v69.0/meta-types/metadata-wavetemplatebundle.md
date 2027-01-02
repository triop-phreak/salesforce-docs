---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cda3f2d7f2e2cb6e2c0ad74eb0507807734607f83ef10024580c5ff04637be95
title: WaveTemplateBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-wavetemplatebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavetemplatebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44523a0bd0f70509f055157874fe6d1c666188611982b5d322070894822cb294
products:
  - Salesforce Platform
---
# WaveTemplateBundle

Represents an Analytics template bundle, which can be used to create Analytics apps. A bundle contains an Analytics template definition and all its related resources.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

An Analytics template bundle is a folder that contains definition files for a template. Unlike other metadata components, a WaveTemplateBundle component isn’t represented by a single component file, but instead by a collection of JSON and CSV definition files. Each definition file represents a resource in a template, such as lenses, dashboards, dataflows, and comma-separated values. For example, this directory structure shows the hierarchy of the folders and files for one Analytics Template definition, template1.

```
waveTemplates
    template1
        template-info.json 
        variables.json 
        ui.json 
        extFiles
            PostalCodes.csv
```

Analytics template bundles must be under a top-level folder that’s named `waveTemplates`. Each bundle must have its own subfolder under the `waveTemplates` folder and be named with the template's fully qualified API name. The bundle folder must contain a template-info.json file to specify the metadata about the template and the references to other definition files. An entire bundle doesn’t have a suffix and definition files can have one of the following suffixes.

| Suffix | Component Type |
| --- | --- |
| .json | JavaScript Object Notation |
| .csv | Comma-Separated Values |

## Version

Introduced in API version 35.0.

## Special Access Rules

Definitions can be created in both managed and unmanaged packages.

## Fields

### assetIcon

- **Type:** string
- **Required:** No
- **Description:** The icon to use by default for new Analytics apps based on this template. Valid values are `1.png` through `20.png`.

### assetVersion

- **Type:** double
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** The specification of the template.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the template.

### templateType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the template.
- **Possible values:**
  - **App**
  - **Dashboard**
  - **Lens**

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

