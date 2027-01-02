---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06476eb8171b6ce83939064fc266ef1817c541dbeb9370752a19ce9d148d18e
title: PardotSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-pardotsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pardotsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3859088aa84a15477911bd24b438e627749e3980a6477f10b6aa3fe0a9103de4
products:
  - Salesforce Platform
---
# PardotSettings

Represents Marketing Cloud Account Engagement settings in your Salesforce org. Account Engagement, formerly known as Pardot, is a B2B marketing automation solution that helps you create meaningful connections, generate more pipeline, and close more deals. Use these settings to configure how Account Engagement collects and displays data.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

This object is stored in a file named `Pardot.Settings` in the `settings` folder of the corresponding package directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Special Access Rules

This metadata type is available only to orgs with Account Engagement.

## Fields

### cdpEnablementStatus

- **Type:** string
- **Required:** No
- **Description:** The status of the enablement in for the account engagement business unit.

### enableAeDataConnector

- **Type:** boolean
- **Required:** No
- **Description:** Enable the Account Engagement Connector for creating Account Engagement Data Streams.

### enableAIEinsteinEngageFreq

- **Type:** boolean
- **Required:** No

### enableAIOptimizedSendTime

- **Type:** boolean
- **Required:** No
- **Description:** Enable Einstein Send Time Optimization for sending Account Engagement emails.

### enableB2bmaAppEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Deprecated.

### enableEngagementHistoryDashboards

- **Type:** boolean
- **Required:** No
- **Description:** Enable the Engagement History Dashboard and allow related Account Engagement data to be shared to campaign records in Salesforce by setting this value to `true`. The default value is `false`. If `enableEnagementHistoryDashboards` is disabled after being enabled, the Engagement History Dashboard is removed, but engagement data continues to be retained and updated.

### enableEnhancedProspectCustomFieldsSync

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Enable Object Sync to enhance with B2B Marketing Analytics or B2B Marketing Analytics Plus by setting this property to `true`. The default value is `false`.

### enablePardotAppV1Enabled

- **Type:** boolean
- **Required:** No
- **Description:** Enable the Account Engagement Lightning App by setting this property to `true`. The default value is `false`.

### enablePardotEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Deprecated.

### enablePardotObjectSync

- **Type:** boolean
- **Required:** No
- **Description:** Deprecated.

### enableProspectActivityDataset

- **Type:** boolean
- **Required:** No
- **Description:** Enable the Prospect and Activity Dataset for B2B Marketing Automation apps by setting this property to `true`. When `enableProspectActivityDataset` is `true`, the datasets take some time to populate. Depending on how much data and the type of licenses you have, enabling this preference can impact the account’s row limit for Analytics.

If `enableProspectActivityDataset` is disabled after being enabled:

- The data that makes up the datasets is deleted.
- The Prospect and Activity Dataset in existing B2B Marketing Automation apps stops getting updates.
- The dataset isn’t available to add to new apps.
- When apps are reconfigured, the dataset is deleted.

Requires that `enableEnagementHistoryDashboards` is set to `true`.

### enableUnifiedEngagementHistoryDashboards

- **Type:** boolean
- **Required:** No

### PardotEngageFreqSetting

- **Type:** boolean
- **Required:** No
- **Description:** Enable Einstein Engagement Frequency for sending Account Engagement emails.

## Declarative Metadata Sample Definition

The following is an example of a PardotSettings component.

```
1 <?xml version="1.0" encoding="UTF-8"?>
2 <PardotSettings xmlns="http://soap.sforce.com/2006/04/metadata">
3     <enablePardotEnabled>true</enablePardotEnabled>
4     <enablePardotAppV1Enabled>true</enablePardotAppV1Enabled>
5     <enableB2bmaAppEnabled>true</enableB2bmaAppEnabled>
6     <enableEngagementHistoryDashboards>true</enableEngagementHistoryDashboards>
7     <enableEnhancedProspectCustomFieldsSync>true</enableEnhancedProspectCustomFieldsSync>
8     <enablePardotObjectSync>true</enablePardotObjectSync>
9     <enableProspectActivityDataset>true</enableProspectActivityDataset>
10     <enableAIOptimizedSendTime>true</enableAIOptimizedSendTime>
11 </PardotSettings>
```

The following is an example `package.xml` that references the previous definition.

```
1 <?xml version="1.0" encoding="UTF-8"?>
2 <Package xmlns="http://soap.sforce.com/2006/04/metadata">
3     <types>
4         <members>Pardot</members>
5         <name>Settings</name>
6     </types>
7     <version>47</version>
8 </Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

