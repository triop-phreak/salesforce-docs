---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dd590dc9c1a4d2216e12e7a74b9816522234aa54536fbbb6c37714af25f79f0
title: IndustriesChannelPartnerInventorySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/chrm-meta-industrieschannelpartnerinventorysettings-api.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/chrm-meta-industrieschannelpartnerinventorysettings-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc8c6cd3672d00234f1ee0c1324a1ae035dc77eb07dc1a2084d401ca89ddc030
products:
  - Sales Cloud
---

# IndustriesChannelPartnerInventorySettings

Represents the setting for enabling Channel Revenue Management feature like Channel Partner Inventory Tracking.



## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/chrm-metadata-api-settings.md) for more details.

## File Suffix and Directory Location

`IndustriesChannelPartnerInventorySettings` values are stored in the `IndustriesChannelPartnerInventorySettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

IndustriesChannelPartnerInventorySettings components are available in API version 63.0 and later.

## Fields

### enableChannelPartnerInventoryTracking

-   **Field Type**: boolean
-   **Description**: Indicates whether the Channel Partner Inventory Tracking feature of Channel Revenue Management is enabled (`true`) or disabled (`false`) for your org.
-   **Default value**: `false`

## Declarative Metadata Sample Definition

The following is an example of an IndustriesChannelPartnerInventorySettings component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesChannelPartnerInventorySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableChannelPartnerInventoryTracking>true</enableChannelPartnerInventoryTracking>
</IndustriesChannelPartnerInventorySettings>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesChannelPartnerInventorySettings</members>
        <name>Settings</name>
    </types>
    <version>63.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/chrm-metadata-api-settings.md). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

