---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aadc5d5b3e391b4c88e10b1fa9f58761e5a8b00f42bc3819a7751b5c5eb2a75
title: PardotEinsteinSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-pardoteinsteinsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pardoteinsteinsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7950068348b6b41524f4fddc2b5dd5d3c471852217f2764cfba59c686f44c1ad
products:
  - Salesforce Platform
---
# PardotEinsteinSettings

Represents PardotEinsteinSettings. Use these settings to learn what factors drive your campaign performance, and get the best possible engagement score for your prospects.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PardotEinsteinSettings values are stored in the `PardotEinstein.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 48.0.

## Fields

### enableCampaignInsight

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Campaign Insights is enabled (`true`) or not (`false`). Einstein Campaign Insights helps you understand what factors drive campaign performance.

The default value is `false`.

### enableEngagementScore

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Behavior Scoring is enabled (`true`) or not (`false`). Einstein Behavior Scoring identifies prospects whose behavior suggests that they are ready to buy, and scores them based on Einstein’s engagement model.

The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the PardotEinstein.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<PardotEinsteinSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableCampaignInsight>true</enableCampaignInsight>
	<enableEngagementScore>true</enableEngagementScore>
</PardotEinsteinSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the PardotEinstein settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>PardotEinstein</members>
 <name>Settings</name>
	</types>
	<version>29.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

