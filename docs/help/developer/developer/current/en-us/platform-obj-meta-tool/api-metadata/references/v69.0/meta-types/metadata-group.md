---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da5fcd9aeced0de165fa755cea13687b2a06d5438b35d0af4811670da17ec622
title: Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-group.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0db0202f93cdd0be1f5657e890adc449421c27041bc8096b23e1152009eed383
products:
  - Salesforce Platform
---

# Group

Represents a set of public groups, which can have users, roles, and other groups.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The file suffix for group components is `.group` and components are stored in the `groups` directory of the corresponding package directory.

## Version

Introduced in API version 24.0.

## Special Access Rules

As of Spring ’20 and later, only authenticated internal and external users can access this type.

## Fields

### description

- **Type:** string
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The description for the group.

### doesIncludeBosses

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 18.0
- **Description:** Required. Indicates whether records shared with users in this group are also shared with users higher in the role hierarchy (`true`) or not (`false`). This field corresponds to the Grant Access Using Hierarchies checkbox on the group’s detail page.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The unique identifier for API access. The `fullName` can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component. Corresponds to **Group Name** in the user interface.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the group. Corresponds to **Label** in the user interface.

## Declarative Metadata Sample Definition

The following is the definition of a group.

```
<?xml version="1.0" encoding="UTF-8"?>
<Group xmlns="http://soap.sforce.com/2006/04/metadata">
    <doesIncludeBosses>true</doesIncludeBosses>
    <fullName>admin</fullName>
    <name>test</name>
</Group>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

