---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23a02ca22d5cf7f7e0b175216b56eab6998c807431d30c6258f46c2aa3f9e933
title: OpportunitySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-opportunitysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-opportunitysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad3023dfba0f6d391927b9e893739b962e342b635cc4a92c0731e0e4dcef81e4
products:
  - Salesforce Platform
---
# OpportunitySettings

Represents org preferences for features such as automatic opportunity updates and similar-opportunity filters.

Use opportunity settings to control the actions that users can perform on their opportunities.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Opportunities values are stored in a single file named `Opportunity.settings` in the `settings` directory of the corresponding package directory.

## Version

Introduced in API version 28.0.

## Fields

### autoActivateNewReminders

- **Type:** boolean
- **Required:** No
- **Description:** Automatically uses scheduled updates for new opportunities.

### customizableProductSchedulesEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Lets Salesforce admins customize product schedules by using custom fields, validation rules, and Apex triggers on the LineItemSchedule object. If customizable product schedules are enabled, you can use custom fields in default schedules and customize their layout, but Apex triggers or validation rules that you apply to default schedules are bypassed.

### doesEnforceStandardOpportunitySaveLogic

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Enforces standard validation and triggers for opportunity products and opportunity product schedules. Default value is `true`. Can't be set to `false`.

### enableExpandedPipelineInspectionSetup

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Displays a Pipeline Inspection setup page to Salesforce admins with all setup steps for enabling and configuring the feature. The set up also includes historical trending. The default value is false.

### enableFindSimilarOpportunities

- **Type:** boolean
- **Required:** No
- **Description:** Lets users see related or similar existing opportunities.

### enableForecastCategoryMetrics

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Lets users see single and cumulative forecast category rollups over a selected period. Applies to the following categories: Best Case, Closed Lost, Closed Won, Commit, Most Likely, Open Pipeline, and Total.

Default value is `true`.

### enableOpportunityFieldHistoryTracking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Enables history tracking for the opportunity field. For more information, see “Field History Tracking” in Salesforce Help. Default value is `true`.

### enableOpportunityInsightsInMobile

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 59.0 and later because the feature is no longer available.

Available in API version 47.0 to 58.0.
- **Description:** Indicates whether a user can see Einstein Opportunity Insights on their mobile device `(true)` or not `(false)`. Einstein Opportunity Insights includes predictions about which deals are likely to be won, reminders to follow up, and notifications when key moments in a deal take place.

### enableOpportunityTeam

- **Type:** boolean
- **Required:** No
- **Description:** Lets users associate team members with opportunities.

### enablePipelineChangesMetrics

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Lets users see net change to the pipeline (positive or negative) contributed by each deal within a selected timeframe. Applies to the following categories: Open Pipeline, New, Won, Increased, Moved In, Moved Out, Decreased, Lost, and Overdue.

Default value is `true`.

### enablePipelineInspection

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Enables the Pipeline Inspection feature in the Opportunity tab. Also enables historical trending for opportunities, if the org has the historical trending org perm. Pipeline Inspection is a consolidated view of pipeline metrics, corresponding opportunities, and highlights of recent opportunity changes and insights. The default value is false.

Also enables historical trending for opportunities, if historical trending isn’t already enabled. To use Pipeline Inspection, additional configuration in Setup is required.

### enablePipelineInspectionFlow

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Enables the Pipeline Inspection Flow Chart in the Opportunity tab. This chart shows Pipeline Inspection users the changes to opportunities in different forecast categories over time. Users can filter results to see the data that’s most useful to them.

To use this feature, access to Revenue Insights is required.

### enablePipelineInspectionHideMyPipeline

- **Type:** boolean
- **Required:** No

### enablePipelineInspectionSingleCategoryRollup

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates that Pipeline Inspection metrics display as single forecast categories `(true)`, or multiple categories rolled up `(false)`. The default value is `(false)`.

To use this feature, Pipeline Inspection configuration in Setup is required.

### enableRevenueInsights

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Sets up Revenue Insights dashboards and installs the related CRM Analytics app. The dashboards give users access to sales performance, pipeline, and forecasting reports and analytics.

Revenue Insights is part of Revenue Intelligence, which is available for an additional cost.

### enableServiceCaseInsights

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Indicates whether insights based on service cases are enabled `(true)` or not `(false)` in Pipeline Inspection. The default value is `(false)`.

### enableUpdateReminders

- **Type:** boolean
- **Required:** No
- **Description:** Lets users enable automatic, scheduled updates on opportunities.

### findSimilarOppFilter

- **Type:** [FindSimilarOppFilter](#findsimilaroppfilter-type)
- **Required:** No
- **Description:** Defines parameters for similar opportunities.

### oppAmountDealMotionEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether deal change highlights are enabled for opportunity amounts `(true)` or not `(false)`. The default value is `(true)`.

### oppCloseDateDealMotionEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** Indicates whether deal change highlights are enabled for opportunity close dates `(true)` or not `(false)`. The default value is `(true)`.

### promptToAddProducts

- **Type:** boolean
- **Required:** No
- **Description:** Prompts users to add related products to an opportunity.

### pushCountEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether the Push Count field is visible to users in opportunity list views and Pipeline Inspection views `(true)` or not (`false`). The default value is (`true`).

### simpleOppCreateFromContact

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether you can create an opportunity with prefilled information (such as the contact’s account) from the Global Actions menu while viewing a contact `(true)` or not `(false)`.

### simpleOppCreateFromEvent

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether you can create an opportunity with prefilled information (such as the event’s account) from the Global Actions menu while viewing an event `(true)` or not `(false)`.

## FindSimilarOppFilter Type

Defines whether to match by entire columns or fields.

### Fields

#### similarOpportunitiesDisplayColumns

- **Type:** string[]
- **Required:** No
- **Description:** The columns to compare.

#### similarOpportunitiesMatchFields

- **Type:** string[]
- **Required:** No
- **Description:** The fields to compare.

## Declarative Metadata Sample Definition

The following is an example of the package file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Opportunity</members>
        <name>Settings</name>
    </types>
    <version>28.0</version>
</Package>
```

The package file references the following Opportunity.settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<OpportunitySettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <autoActivateNewReminders>true</autoActivateNewReminders>
  <customizableProductSchedulesEnabled>false</customizableProductSchedulesEnabled>
  <doesEnforceStandardOpportunitySaveLogic>true</doesEnforceStandardOpportunitySaveLogic>
  <enableFindSimilarOpportunities>true</enableFindSimilarOpportunities>
  <enableForecastCategoryMetrics>true</enableForecastCategoryMetrics>
  <enablePipelineChangesMetrics>true</enablePipelineChangesMetrics>
  <findSimilarOppFilter>
    <similarOpportunitiesMatchFields>OPPORTUNITY.Account</similarOpportunitiesMatchFields>
    <similarOpportunitiesMatchFields>OPPORTUNITY.OpportunityCompetitors</similarOpportunitiesMatchFields>
    <similarOpportunitiesMatchFields>CustomField__c</similarOpportunitiesMatchFields>
    <similarOpportunitiesDisplayColumns>CustomField__c</similarOpportunitiesDisplayColumns>
  </findSimilarOppFilter>
  <enableOpportunityFieldHistoryTracking>true</enableOpportunityFieldHistoryTracking>
  <enableOpportunityInsightsInMobile>false</enableOpportunityInsightsInMobile>
  <enableOpportunityTeam>true</enableOpportunityTeam>
  <enableUpdateReminders>true</enableUpdateReminders>
  <promptToAddProducts>true</promptToAddProducts>
..<oppAmountDealMotionEnabled>true</oppAmountDealMotionEnabled>
..<oppCloseDateDealMotionEnabled>true</oppCloseDateDealMotionEnabled>
</OpportunitySettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

