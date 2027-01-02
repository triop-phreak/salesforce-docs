---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab23ff64f8681a5a5a2244916fc849454cbd04ee3da8568588d7d477e1bfd4f1
title: EventSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-eventsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-eventsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d36fdac3ab3954a02d84082a6812d54d38b512e14e871ab1976336ba91dab19d
products:
  - Salesforce Platform
---

# EventSettings

Represents an org's platform event settings for Event Monitoring.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EventSettings components have the suffix `.settings` and are stored in the `settings` folder.

## Version

Introduced in API version 47.0.

## Fields

### bypassMeteringBlock

- **Type:** boolean
- **Required:** No
- **Description:** Determines the behavior of metering service protection for Transaction Security policies. When `true`, metering occurs but doesn't block the user operation that triggered the policy. When `false` and a policy can't be handled within three seconds, metering occurs and the user's action is blocked. Default value is `false`.

### enableApexLimitEvents

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) Apex Limit events.

### enableDeleteMonitoringData

- **Type:** boolean
- **Required:** No
- **Description:** Allows (`true`) or disallows (`false`) Apex limits. Default value is `false`.

### enableDynamicStreamingChannel

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) the dynamic creation of a streaming channel when you subscribe to generic streaming. Default value is `false`.

### enableEventLogGeneration

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) the generation of event monitoring log files. Default value is `false`.

### enableEventLogWaveIntegration

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) the integration of event monitoring log files and Analytics apps. Analytics apps help you visualize your user’s activity. Default value is `false`.

### enableLightningLoggerEvents

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) the generation of Lightning Logger events. Lightning Logger events track information about custom Lightning web components. Default value is `false`. Requires Salesforce Shield or Salesforce Event Monitoring add-on subscriptions.

### enableLoginForensics

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) the Login Forensics feature. Login Forensics helps you track and audit your org's user login activity. Default value is `false`. Available in API versions 47.0–49.0.

**tip:** In versions 50.0 and later, enable LoginEvent on the Event Manager Setup page.

### enablePlatformTracing

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) Platform Tracing in the org. Default value is `true`.

### enableStreamingApi

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) Streaming API in the org. Default value is `true`.

### enableTransactionSecurityPolicies

- **Type:** boolean
- **Required:** No
- **Description:** Enables (`true`) or disables (`false`) the ability to create and use transaction security policies in the Salesforce UI. Default value is `false`.

### eventLogRetentionDuration

- **Type:** int
- **Required:** No
- **Description:** Specifies the number of days (between 30 and 365) that your event log file data is retained for. If this value is not set, your event log file data is retained for 1 year by default.

## Declarative Metadata Sample Definition

The following is an example of an `EventSettings.settings` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<EventSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableDeleteMonitoringData>true</enableDeleteMonitoringData>
    <enableDynamicStreamingChannel>false</enableDynamicStreamingChannel>
    <enableEventLogWaveIntegration>true</enableEventLogWaveIntegration>
    <enableStreamingApi>true</enableStreamingApi>
    <enableTransactionSecurityPolicies>true</enableTransactionSecurityPolicies>
</EventSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the Event settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>Event</members>
 <name>Settings</name>
 </types>
 <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

