---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bebba219433c6befba7d4ca5a23a3188e4015b1a92014d982542649f46cb1d5e
title: HighVelocitySalesSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-highvelocitysalessettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-highvelocitysalessettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7d704ad2570d451a8be4a6c373ca18d2423c119554f181a9803ba58f6b1dbac
products:
  - Salesforce Platform
---

# HighVelocitySalesSettings

Represents an org’s Sales Engagement settings. With Sales Engagement, you can make your inside sales team as effective as possible.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

HighVelocitySalesSettings values are stored in a single file named `HighVelocitySales.settings` in the `settings` directory of the corresponding package directory.

## Version

Introduced in API version 47.0.

## Fields

### enableACAutoSendEmail

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether a cadence step of type Automated Send can be created `(true)` or not `(false)`. Allowing Salesforce to automatically send an email to a prospect can make your sales team more efficient, because reps don’t have to send the email themselves.

Default value is `true`.

### enableACChangeTargetAssignee

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether target assignees, target owners, and users with access to related cadences can update target assignees `(true)` or not `(false)`.

### enableACSkipWeekends

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether Skip Weekends is enabled `(true)` or not `(false)`.

### enableAssistiveCdncAgent

- **Type:** boolean
- **Required:** No

### enableAutoBdrEmailPref

- **Type:** boolean
- **Required:** No

### enableAutoBdrVoicePref

- **Type:** boolean
- **Required:** No

### enableBusinessHours

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether Business Hours is enabled in Sales Engagement `(true)` or not `(false)`.

### enableCadenceVariantTestingPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether AB testing for cadence steps is enabled `(true)` or not `(false)`.

### enableChgTgtAssigneeUsrPermPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether the change target assignee action is controlled by user permission `(true)` or not `(false)`.

### enableDispositionCategory

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Call Outcomes For Branching is enabled in Sales Engagement `(true)` or not `(false)`. Use Call Outcomes For Branching to group calls into different outcome categories such as "Left Voicemail" or "Not Interested." You can see the outcomes in a report, or use them to determine how cadences are branched. `enableHighVelocitySales` must be `true` to use Sales Engagement.

Default value is `false`.

### enableEinsteinSdrEmailPref

- **Type:** boolean
- **Required:** No

### enableEngagementWaveAnalyticsPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether you can see engagement statistics in CRM Analytics `(true)` or not `(false)`. Use CRM Analytics to analyze information about calls, engagement, and how each sales rep moves through their cadence steps.

### enableHighVelocitySales

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Sales Engagement is enabled `(true)` or not `(false)`. If enabled, it turns on the features required for the product and makes the app available to users.

Default value is `false`.

### enableHighVelocitySalesSetup

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Sales Engagement is enabled `(true)` or not `(false)`.

Default value is `false`.

### enableInvoiceAttributionPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether Invoice Attribution is enabled `(true)` or not `(false)`.

### enableLogACallForCTIPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether Log a Call appears to CTI users by default `(true)` or not `(false)`.

### enableLogTasksForLinkedInPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether users can log standard tasks upon completion of a LinkedIn step `(true)` or not `(false)`.

### enableMultipleCadencesPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Indicates whether targets can be assigned to multiple cadences `(true)` or not `(false)`.

### enableOpportunityAttributionPermPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether Opportunity Attribution is enabled `(true)` or not `(false)`.

### enableProspectingCenterPref

- **Type:** boolean
- **Required:** No

### enableQuickCadenceAutoSendEmail

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Indicates whether Automated Email send is enabled for Sales Engagement quick cadences `(true)` or not `(false)`.

### enableTaskLoggingPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether users can log tasks after manual completion of a cadence step `(true)` or not `(false)`.

## Declarative Metadata Sample Definition

The following is an example of the `HighVelocitySales.settings` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<HighVelocitySalesSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <enableACAutoSendEmail>false</enableACAutoSendEmail>
  <enableACChangeTargetAssignee>false</enableACChangeTargetAssignee>
  <enableACSkipWeekends>false</enableACSkipWeekends>
  <enableBusinessHours>false</enableBusinessHours>
  <enableCadenceVariantTestingPref>false</enableCadenceVariantTestingPref>
  <enableChgTgtAssigneeUsrPermPref>false</enableChgTgtAssigneeUsrPermPref>
  <enableDispositionCategory>true</enableDispositionCategory>
  <enableEngagementWaveAnalyticsPref>true</enableEngagementWaveAnalyticsPref>
  <enableHighVelocitySales>true</enableHighVelocitySales>
  <enableHighVelocitySalesSetup>true</enableHighVelocitySalesSetup>
  <enableInvoiceAttributionPref>false</enableInvoiceAttributionPref>
  <enableLogACallForCTIPref>false</enableLogACallForCTIPref>
  <enableLogTasksForLinkedInPref>false</enableLogTasksForLinkedInPref>
  <enableMultipleCadencesPref>false</enableMultipleCadencesPref>
  <enableOpportunityAttributionPermPref>false</enableOpportunityAttributionPermPref>
  <enableQuickCadenceAutoSendEmail>false</enableQuickCadenceAutoSendEmail>
  <enableTaskLoggingPref>true</enableTaskLoggingPref>
</HighVelocitySalesSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the HighVelocitySalesSettings settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>HighVelocitySalesSettings</members>
 <name>Settings</name>
	</types>
	<version>47.0</version>
</Package>
```

