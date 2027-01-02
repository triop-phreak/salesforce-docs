---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdc20bcfb289aa9bf77f5e2dda535792624dd3efade00b0989493893f4b25003
title: DevHubSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-devhubsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-devhubsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddc879b194497b34206f5c1c3fa52fe9cf9eea1b89a1f9bfd5bddf03522edc48
products:
  - Salesforce Platform
---

# DevHubSettings

Represents Dev Hub settings.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all org settings metadata types are accessed using the Settings name. See Settings for more details.

## File Suffix and Directory Location

DevHubSettings values are stored in the `DevHub.settings` file in the `settings` folder. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

DevHubSettings are available in API version 47.0 and later.

## Fields

### developerInsightsDevPreview

- **Type:** boolean
- **Required:** No

### devOpsAnalyticsDevPreview

- **Type:** boolean
- **Required:** No

### enableALMDevopsCorePref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether the Lifecycle Center is enabled: `true` or `false`. When enabled, you can access the AI-powered, Lifecycle Center for change and release management in the org.

### enableALMSimpleDeployDataPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether configuration data migration to a target org is enabled: `true` or `false`. When enabled, you can migrate configuration data from a Salesforce org to a target org.

To enable `enableALMSimpleDeployDataPref`, first enable `enableALMSimpleDeployPref`.

### enableALMSimpleDeployPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether metadata deployment to a target org is enabled: `true` or `false`. When enabled, you can deploy the metadata from a Salesforce org to a target org.

### enableDevOpsCenter

- **Type:** boolean
- **Required:** No

### enableDevOpsCenterGA

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether DevOps Center managed package is enabled: `true` or `false`. When enabled, you can install and use the generally available (GA) DevOps Center package in the org. This is an older version of Lifecycle Center.

### enableDevopsCenterMigrationPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether migration from the DevOps Center managed package to the Lifecycle Center is enabled: `true` or `false`. When enabled, you can migrate projects from the DevOps Center managed package to the Lifecycle Center in the org.

**note:** enableDevopsCenterMigrationPref is available as a developer preview. Feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

### enableDevopsTestingPref

- **Type:** boolean
- **Required:** No

### enablePackaging2

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether unlocked and second-generation managed packaging is enabled: `true` or `false`.

To enable `enablePackaging2`, first enable `enableScratchOrgManagementPref`.

### enableScratchOrgManagementPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Dev Hub is enabled: `true` or `false`. When enabled, a Dev Hub allows you to create and manage scratch orgs.

### enableScratchOrgSnapshotPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Scratch Org Snapshots is enabled: `true` or `false`. When enabled, you can create snapshots of a fully configured scratch org. A snapshot is a point-in-time copy of a scratch org that you can use to create additional scratch orgs.

### enableShapeExportPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates whether Org Shape is enabled: `true` or `false`. When enabled, you can create org shapes as the basis for scratch orgs.

## Declarative Metadata Sample Definition

The following is an example of a DevHubSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DevHubSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enablePackaging2>true</enablePackaging2>
    <enableScratchOrgManagementPref>true</enableScratchOrgManagementPref>
</DevHubSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

