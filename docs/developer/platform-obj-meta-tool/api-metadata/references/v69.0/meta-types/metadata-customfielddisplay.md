---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b31d50e720d79d217c53adca6c684ee2a6c0a06486390856d27a888ca6fe9a2
title: CustomFieldDisplay
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customfielddisplay.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfielddisplay.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bad956ee6ef28bd39e97cf46aeeee0c6d3a122e5d916cc1b57bfa7483f83756a
products:
  - Salesforce Platform
---

# CustomFieldDisplay

Represents the view type assigned to product attribute custom fields.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CustomFieldDisplay components have the suffix `.customFieldDisplay`.

## Version

Introduced in API version 63.0.

## Fields

### displayType

- **Type:** CustomFieldDisplayType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The view type of the product attribute custom fields. Values are:
- **Possible values:**
  - **ColorSwatch**
  - **Dropdown**
  - **Pill**

### fieldApiName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name of the product attribute, for example, color_c.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Optional. An auto-generated value that doesn’t impact the behavior of the metadata type. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The primary label for this object.

## Declarative Metadata Sample Definition

The following is an example of a CustomFieldDisplay component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomFieldDisplay xmlns="http://soap.sforce.com/2006/04/metadata">
	<masterLabel>cfd1</masterLabel>
	<fieldApiName>Color__c</fieldApiName>
	<displayType>Pill</displayType>
	<isProtected>false</isProtected>
</CustomFieldDisplay>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
	<members>*</members>
	<name>CustomFieldDisplay</name>
	</types>
	<version>63.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

