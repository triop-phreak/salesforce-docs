---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba4ed28f9fae05769aa2bf74eaa8b0a893f26a429022fd7afbb59f5628ffa19a
title: AppAnalyticsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-appanalyticssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-appanalyticssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d498462e855b35edd6e6f247031a2a25d2cbd5f93d92809a253a1b3a0dfd0e86
products:
  - Salesforce Platform
---

# AppAnalyticsSettings

Represents settings to retrieve AppExchange App Analytics usage data.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AppAnalyticsSettings values are stored in the `AppAnalytics.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 50.0.

## Fields

### enableAppAnalyticsEnabled

- **Type:** boolean
- **Required:** No

### enableAppAnalyticsNamespaceOrgEnabled

- **Type:** boolean
- **Required:** No

### enableAppAnalyticsOptOut

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether the collection of AppExchange App Analytics package usage data from this org is disabled (`true`) or not (`false`). Default is `false`.

### enableSimulationMode

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether AppExchange App Analytics simulation mode is enabled (`true`) or disabled (`false`). Default is `false`.

## Declarative Metadata Sample Definition

The following is an example of the AppAnalytics.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AppAnalyticsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableSimulationMode>true</enableSimulationMode>
	<enableAppAnalyticsOptOut>false</enableAppAnalyticsOptOut>
</AppAnalyticsSettings>
```

## Example Package Manifest

This example package manifest deploys or retrieves AppAnalytics settings metadata.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>AppAnalytics</members>
 <name>Settings</name>
	</types>
	<version>50.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

