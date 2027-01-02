---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 122bc145aff082616170f06f597bbe0f54d3bf98e08fb2692372a43f24da90b7
title: ChatterExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-chatterextension.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-chatterextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7d5e458c96e23a5d7361e8f03933579e493031e92babf1bf8a5e316757321d8
products:
  - Salesforce Platform
---

# ChatterExtension

Represents the metadata used to describe a Rich Publisher App that’s integrated with the Chatter publisher.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ChatterExtension components are stored in the **ChatterExtensions** directory. Files use the **.ChatterExtension** file extension.

## Fields

### compositionComponent

- **Type:** string
- **Required:** Yes
- **Description:** Required. The composition component of the Rich Publisher App that you provide. It’s comprised of the `lightning:availableForChatterExtensionComposer` interface.

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. The description of your custom Rich Publisher App.

### extensionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of your extension. That is, your Rich Publisher App.

### headerText

- **Type:** string
- **Required:** No
- **Description:** The text to show in the header of your app composer. Header text is required for Lightning type extensions. This text can be localized.

### hoverText

- **Type:** string
- **Required:** No
- **Description:** The text to show when a user mouses over your extension’s icon. Mouse-over text is required for Lightning type extensions. This text can be localized.

### icon

- **Type:** string
- **Required:** Yes
- **Description:** Required. The icon to show in the Chatter publisher. Use an existing file asset id from your org.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value. It currently has no impact.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the ChatterExtension object.

### renderComponent

- **Type:** string
- **Required:** Yes
- **Description:** Required. The rendering component of the Rich Publisher App that you provide. It’s comprised of the `lightning:availableForChatterExtensionRenderer` interface.

### type

- **Type:** ChatterExtensionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Describes the type of the extension. Currently, the only value supported is `Lightning`. Included to allow for other possible types in the future.

## Retrieving ChatterExtension

Using an API tool, you can get extension information from `package.xml` using this code.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>xw1</members>
 <name>ChatterExtension</name>
 </types>
 <version>41.0</version>
</Package>
```

Use the `<members>` tag to name a specific extension (in this example, `xw1`), or use the wildcard (*) symbol to retrieve all your extensions.

Here’s an example of retrieved information.

```
<?xml version="1.0" encoding="UTF-8"?>
<ChatterExtension xmlns="http://soap.sforce.com/2006/04/metadata">
 <compositionComponent>xwComp</compositionComponent>
 <description>des</description>
 <extensionName>xw1</extensionName>
 <headerText>h1</headerText>
 <hoverText>h2</hoverText>
 <icon>tiger</icon>
 <masterLabel>primary</masterLabel> 
 <renderComponent>xwRend</renderComponent>
 <type>Lightning</type>
</ChatterExtension>
```

## Version

ChatterExtension is a new feature in API version 41.0.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

