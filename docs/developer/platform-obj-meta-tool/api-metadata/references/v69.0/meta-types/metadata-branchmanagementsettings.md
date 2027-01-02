---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c40a42f8260a0cb93205178771616093c02d00bb17bf851d6f842c5a15c2061
title: BranchManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-branchmanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-branchmanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 962ffa5dc44fdc9b988ee739e1f7877c1f2be4cd44ecefba902a40fd5026de6f
products:
  - Salesforce Platform
---

# BranchManagementSettings

Represents the branch management settings for an org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`BranchManagementSettings` values are stored in the `BranchManagement.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 51.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### associateAccountWithBranch

- **Type:** boolean
- **Required:** No
- **Description:** Automatically associates new accounts with the user’s current branch by creating branch unit customer records. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a BranchManagementSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<BranchManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <associateAccountWithBranch>true</associateAccountWithBranch>
</BranchManagementSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>BranchManagement</members>
        <name>Settings</name>
    </types>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

