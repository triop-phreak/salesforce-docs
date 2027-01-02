---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78e7b361c6209061d1c2961c88833dedd2ef9476795b956aa0d0d9043f437132
title: Territory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-territory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-territory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1df67b7f76af8df6e23280a53084ef2e034db7ea6e72fbaac429b6477f9d7d0
products:
  - Salesforce Platform
---
# Territory

Represents a territory.

## Parent Type

This type extends [RoleOrTerritory](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-roleorterritory.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix for territory components is `.territory` and components are stored in the `territories` directory of the corresponding package directory.

## Version

Introduced in API version 24.0.

## Fields

### accountAccessLevel

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 31.0
- **Description:** Specifies whether users in this territory can access accounts that are assigned to this territory and are otherwise inaccessible.

If your organization’s sharing model for accounts is Public Read/Write, valid values are only `Edit` and `All`.

If no value is set for this field, this field value uses the default access level that is specified in the Manage Territory page in Setup.
- **Possible values:**
  - **Read**
  - **Edit**
  - **All**

### fullName

- **Type:** string
- **Required:** No
- **Description:** The unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component. Corresponds to **Territory Name** in the user interface.

### parentTerritory

- **Type:** string
- **Required:** No
- **Description:** The territory above this territory in the territory hierarchy.

## Declarative Metadata Sample Definition

The following is the definition of a territory.

```
<?xml version="1.0" encoding="UTF-8"?>
<Territory xmlns="http://soap.sforce.com/2006/04/metadata">
    <accountAccessLevel>Edit</accountAccessLevel>
    <caseAccessLevel>Edit</caseAccessLevel>
    <contactAccessLevel>Edit</contactAccessLevel>
    <description>Sample Territory</description>
    <mayForecastManagerShare>false</mayForecastManagerShare>
    <name>T22name</name>
    <opportunityAccessLevel>Read</opportunityAccessLevel>
</Territory>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

