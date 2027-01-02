---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8694d25c43c771f65db9928f832ad739b6ec88ca615879d8be2bf33d0a394aaa
title: TagSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-tagset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-tagset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ce47efa331a35f4a867ec97a3d27858a00b14fbf373bbdaef1615cd1d17b12f
products:
  - Salesforce Platform
---
# TagSet

Represents a category that groups related Tag records. A TagSet defines the classification category, and its associated Tag records represent the individual values within that category. For example, a TagSet named DataDomain might group Tags such as Financial, Operational, or Legal. TagSets can be organized into a hierarchy, where a parent TagSet contains one or more child TagSets. This hierarchy allows you to make progressively granular classifications.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

TagSet components have the suffix `.tagSet` and are stored in the `tagSet` folder.

## Version

Introduced in API version 67.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the tag set.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label that identifies the tag set in the Salesforce user interface.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name of the tag set. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### options

- **Type:** [TagOption[]](./metadata-tag.md#tagoption-type)
- **Required:** No
- **Description:** A list of options associated with the tag set.

### properties

- **Type:** [TagProperty[]](./metadata-tag.md#tagproperty-type)
- **Required:** No
- **Description:** A list of properties associated with the tag set.

### tags

- **Type:** [Tag[]](./metadata-tag.md)
- **Required:** No
- **Description:** A list of tags included in this tag set.

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

Use the listMetadata() call to discover custom Tags and TagSets in your org.

