---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fea9630c02753a47b439dadceaf6043bcfc95f2313b544fd797c1078c974e706
title: PlatformEventSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-platformeventsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-platformeventsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30ee3be298440f2ba57b06b9869107d2cb13151d4180d2a9978e490aaa0487c5
products:
  - Salesforce Platform
---
# PlatformEventSettings

Represents settings for platform events and change data capture events.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`PlatformEventSettings` values are stored in the `PlatformEvent.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 58.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### enableEnhancedUsageMetrics

- **Type:** boolean
- **Required:** No
- **Description:** Enables enhanced usage metrics for queries run against PlatformEventUsageMetric. Enhanced usage metrics provide additional fields for the queries and granular time segments. For more information, see [Enhanced Usage Metrics](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_monitor_enhanced_usage.htm) in the Platform Events Developer Guide. Default value is `false`.

### rollbackApexTriggerOnUnhandledException

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a PlatformEventSettings component that enables the enhanced usage metrics feature.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableEnhancedUsageMetrics>true</enableEnhancedUsageMetrics>
</PlatformEventSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PlatformEvent</members>
        <name>Settings</name>
    </types>
    <version>58.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

