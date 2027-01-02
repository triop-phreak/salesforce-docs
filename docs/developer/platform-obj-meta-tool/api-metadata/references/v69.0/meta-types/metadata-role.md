---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cae657e8be3b26aa6e0330d2a7c9905ea73cbecec5618afbe318d5d9ccf0b09a
title: Role
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-role.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-role.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d04568420947fd74250afbf79f9f3b9cf20446197f805b7404dd3dd128cb8dc6
products:
  - Salesforce Platform
---
# Role

Represents a role in your organization.

## Parent Type

This type extends [RoleOrTerritory](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-roleorterritory.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix for role components is `.role` and components are stored in the `roles` directory of the corresponding package directory.

## Version

Introduced in API version 24.0.

## Fields

### fullName

- **Type:** string
- **Required:** No
- **Description:** The unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component. Corresponds to **Role Name** in the user interface.

### parentRole

- **Type:** string
- **Required:** No
- **Description:** The role above this role in the hierarchy.

## Declarative Metadata Sample Definition

The following is the definition of a role.

```
<?xml version="1.0" encoding="UTF-8"?>
<Role xmlns="http://soap.sforce.com/2006/04/metadata">
    <caseAccessLevel>Edit</caseAccessLevel>
    <contactAccessLevel>Edit</contactAccessLevel>
    <description>Sample Role</description>
    <mayForecastManagerShare>false</mayForecastManagerShare>
    <name>R22</name>
    <opportunityAccessLevel>Read</opportunityAccessLevel>
</Role>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

