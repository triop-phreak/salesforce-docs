---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fa946e3a94a449c1636c43b744b68565dc2ab9859007b6ddb98a95b9e833a65
title: PathAssistantSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-pathassistantsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pathassistantsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8af224eea4216641bae46187f28383c16b295bf67e8b50a2ba7bc874e92b39f0
products:
  - Salesforce Platform
---
# PathAssistantSettings

Represents the Path preference setting.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PathAssistantSettings components have the suffix `.settings` and are stored in the `settings` folder.

## Version

Introduced in API version 34.0.

## Fields

### canOverrideAutoPathCollapseWithUserPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Keeps a user's path expanded to show guidance and key fields on all their records. A user's path stays expanded until the user collapses it. To use this preference, Path must be enabled.

Default value is `false` for all editions. When set to `false`, the user’s path is collapsed when the page loads.

### pathAssistantEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** Determines whether the preference is enabled for Path. Default value is `true` for Enterprise Edition and `false` for other editions.

### pathAssistantForOpportunityEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Determines whether the preference is enabled for Path in Opportunity or not.

Available in API version 34.0 and earlier.

## Declarative Metadata Sample Definition

The following is an example of a PathAssistantSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PathAssistantSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <pathAssistantEnabled>true</pathAssistantEnabled>
    <canOverrideAutoPathCollapseWithUserPref>true</canOverrideAutoPathCollapseWithUserPref>
</PathAssistantSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PathAssistant</members>
        <name>Settings</name>
    </types>
    <version>API</version>
</Package
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

