---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75bde70810fe1b1321b0bc7b74dfa1e0939c65841531d63f266cae7c7742ef47
title: UIBundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-uibundle.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-uibundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c959c4c34858767f307ce7197728bcf18177ffc8dd1dca2dcd4983979d1c8fb2
products:
  - Salesforce Platform
---
# UIBundle

Represents the UI of a Salesforce Multi-Framework app, such as a React app.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UIBundle components have the suffix `.uibundle-meta.xml` and are stored in the `uiBundles/``your_app` folder.

## Version

Introduced in API version 66.0.

## Special Access Rules

Ensure that the Salesforce app domain is enabled for your org in React Development with Salesforce Multi-Framework in Setup.

The UIBundle metadata type can contain up to 2,500 files.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of what the web application does.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Specifies whether the web application is accessible (`true`) or not (`false`).

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** For internal use only.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the web-application name that appears in the UI.

### target

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Specifies the Salesforce target where the app is supported.
- **Possible values:**
  - **AppLauncher** — Deprecated in API version 67.0. Instead, use `CustomApplication`. Makes the app available in the App Launcher.
  - **CustomApplication** — When used with the CustomApplication metadata type, makes the app available in the App Launcher. This is the default target if you don’t specify a value. Available in API version 67.0 and later.
  - **Experience** — Indicates that the app is an external-facing site or portal and makes it available in the Digital Experiences app.

### version

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates the version of the web application.

## Declarative Metadata Sample Definition

The following is an example of a UIBundle component.

```
<UIBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Customer Portal</masterLabel>
    <description>Customer self-service portal built with React.</description>
    <isActive>true</active>
    <target>Experience</target>
    <version>1</version>
</UIBundle>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>UIBundle</name>
    </types>
    <version>66.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

