---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd18233eb5a15a7bca621f804c7a2683597af69938c133d521a6fc096327e8c7
title: IndustriesConnectedServiceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-industriesconnectedservicesettings.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-industriesconnectedservicesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1194fa6237b22d991c643b371adcc3440900d030f657ff5befb6b58d2b7366cd
products:
  - Manufacturing
---

# IndustriesConnectedServiceSettings

Represents the settings for enabling Manufacturing cloud feature Telemetry Definition and Action Management.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`IndustriesConnectedServiceSettings` values are stored in the `IndustriesConnectedServiceSettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

IndustriesConnectedServiceSettings components are available in API version 65.0 and later.

## Fields

### enablePrebuiltCmpntTlmtryMgmt

-   **Field Type**: boolean
-   **Description**: Indicates whether the prebuilt components for Telemetry Definition and Action Managements feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. The default value is `false`.

### enableTelemetryDefActnMgmt

-   **Field Type**: boolean
-   **Description**: Indicates whether the Telemetry Definition and Action Management feature of Manufacturing cloud is enabled (`true`) or disabled (`false`) for your org. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an IndustriesConnectedServiceSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesConnectedServiceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enablePrebuiltCmpntTlmtryMgmt>false</enablePrebuiltCmpntTlmtryMgmt>
    <enableTelemetryDefActnMgmt>true</enableTelemetryDefActnMgmt>
</IndustriesConnectedServiceSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>IndustriesConnectedService</members>
        <name>Settings</name>
    </types>
    <version>65.0</version>
</Package>
```

