---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a1eb6d8c0b85b7cee490c8e7cbfa79bc120414f0cc8eec9480d5e56c438d69f
title: Tag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-tag.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-tag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad8518c45814a408cc53d12010aef3053ba79dfc0e9e6f2c1d7f26547b23108f
products:
  - Salesforce Platform
---
# Tag

Represents a named label that can be applied to Salesforce metadata records to categorize, describe, or classify them. Tags are organized within a TagSet, which defines the category they belong to. For example, a TagSet named DataDomain might contain Tags such as Financial, Operational, or Legal. Use Tag to define the individual classification values available in a category.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Tag components are stored in `.tagset` files as children of TagSet.

## Version

Introduced in API version 67.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the tag.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label that identifies the tag in the Salesforce user interface.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name of the tag. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### options

- **Type:** [TagOption[]](#tagoption-type)
- **Required:** No
- **Description:** A list of options associated with the tag.

### properties

- **Type:** [TagProperty[]](#tagproperty-type)
- **Required:** No
- **Description:** A list of properties associated with the tag.

## TagOption Type

Represents an option associated with a tag.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the option.

#### value

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. The value of the option.

## TagProperty Type

Represents a property associated with a tag.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the property.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value of the property.

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

Use the listMetadata() call to discover custom Tags and TagSets in your org.

