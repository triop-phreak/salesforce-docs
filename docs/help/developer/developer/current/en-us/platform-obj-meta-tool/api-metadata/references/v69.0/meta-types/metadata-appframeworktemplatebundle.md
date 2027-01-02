---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53f3efd0424ad372c223ea31b30e2d7961ee82c8d6bb08ecb9d4aaaac6c2fbbf
title: AppFrameworkTemplateBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-appframeworktemplatebundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-appframeworktemplatebundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: addf7db0e1570a07b0b36d09b9e3477f9e99f23748a6bbe19a212ee307777705
products:
  - Salesforce Platform
---

# AppFrameworkTemplateBundle

Represents the app framework template bundle. Use these templates for and Tableau Next assets.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

An app framework template bundle is a folder that contains definition files for a template. Unlike other metadata components, a AppFrameworkTemplateBundle component isn’t represented with a single component file, but instead by a collection of JSON and other definition files. Each definition file represents a resource in a template, such as semantic models, workspaces, visualizations, and dashboards. For example, this directory structure shows the hierarchy of the folders and files for one app framework template definition, myTemplate.

```
appTemplates
  myTemplate
    template-info.json
    create-chain.json
    rules.json
    variables.json 
    layout.json
    workspaces
      myWorkspace.json
    dashboards
      myDashboard.json
```

App framework template bundles must be under a top-level folder that’s named `appTemplates`. Each bundle must have its own subfolder under the `appTemplate` folder and named with the template's fully qualified API name. The bundle folder must contain a template-info.json file to specify the metadata about the template and the references to other definition files. An entire bundle doesn’t have a suffix and definition files can have one of the these suffixes.

| Suffix | Component Type |
| --- | --- |
| .json | JSON file |
| .html | HTML file |

## Version

Introduced in API version 64.0.

## Special Access Rules

Create definitions in both managed and unmanaged packages.

## Fields

### assetVersion

- **Type:** double
- **Required:** No
- **Description:** The API version of the template bundle.

### description

- **Type:** string
- **Required:** No
- **Description:** The description for the template.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required

### maxAppCount

- **Type:** int
- **Required:** No
- **Description:** The maximum number of apps that can be created from this template.

### templateBadgeIcon

- **Type:** string
- **Required:** No
- **Description:** The badge icon for the template. This must be a `.png` file type.

### templateStatus

- **Type:** string
- **Required:** No
- **Description:** The status of the template.

### templateSubtype

- **Type:** string
- **Required:** No
- **Description:** The subtype of the template.

### templateType

- **Type:** string
- **Required:** Yes
- **Description:** The type of the template.

## Declarative Metadata Sample Definition

This is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
<types>
    <members>myTemplate</members>
    <name>AppFrameworkTemplateBundle</name>
</types>
<version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

