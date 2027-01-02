---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2e51b501cff234fa719d06deb614189cd75e9c02684a251f9cc8a1af895fd58
title: WorkforceEngagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-workforceengagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-workforceengagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1c24c6cd33521181db1faf40d2e87d0b742d4889773d812fd2f9c97726cab2c
products:
  - Salesforce Platform
---
# WorkforceEngagementSettings

Represents settings for Workforce Engagement Management.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

WorkforceEngagementSettings components are stored in the `WorkforceEngagement.settings` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

To use Workforce Engagement settings, the org requires a Workforce Engagement license.

## Fields

### enableHistoricalAdherence

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether historical adherence is enabled (`true`) or not enabled (`false`).

### enableIndividualAdherence

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether individual adherence is enabled (`true`) or not enabled (`false`).

### enableIntradayManagement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates whether the intraday management dashboard is enabled (`true`) or not enabled (`false`).

### enableMachineLearningForecasting

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether machine learning-based forecasting is used (`true`) or not used (`false`).

### enableRealTimeAdherence

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates whether real-time adherence is enabled (`true`) or not enabled (`false`). To use real-time adherence, you must also enable Omni-Channel.

### enableWorkforceEngagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Workforce Engagement is enabled (`true`) or not enabled (`false`).

### enableWorkforceEngagementConfiguration

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the Workforce Engagement Configuration App is installed or enabled (`true`) or not (`false`). If `true`, it grants access to the Lightning App as well as the app's Job Profile Mapping tab. It also defaults the standard and custom profile tab settings to On. If `false`, it removes access to the app and tab but doesn’t delete the app metadata.

## Declarative Metadata Sample Definition

The following is an example of a `WorkforceEngagement.settings` component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WorkforceEngagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <enableMachineLearningForecasting>true</enableMachineLearningForecasting>
   <enableWorkforceEngagement>true</enableWorkforceEngagement>
   <enableWorkforceEngagementConfiguration>true</enableWorkforceEngagementConfiguration>
   <enableHistoricalAdherence>true</enableHistoricalAdherence>
   <enableenableIndividualAdherence>true</enableIndividualAdherence>
   <enableIntradayManagement>true</enableIntradayManagement>
   <enableRealTimeAdherence>true</enableRealTimeAdherence>
</WorkforceEngagementSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
2 <Package xmlns="http://soap.sforce.com/2006/04/metadata">
3     <types>
4         <members>WorkforceEngagement</members>
5         <name>Settings</name>
6     </types>
7     <55.0>[ftest]</55.0>
8 </Package>
```

## Usage

When enableMachineLearningForecasting is set to `false`, we clean up data from our Ofek forecasting platform. The original copy of the same set of data is stored in the Core app, so no data is lost.

