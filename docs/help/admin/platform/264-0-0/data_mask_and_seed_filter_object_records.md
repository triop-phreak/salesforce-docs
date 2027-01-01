---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cef0ab8292508f9f3620923d30327db39b032b030f3b80276a458f8e052e09fb
title: Filter Object Records for Masking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_filter_object_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_filter_object_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f88be9507e39129de2e4e90fd48174d56e60cd62755f5b9137692d3e99f721e
description: Add object filters in masking policies in order that masking job processing selects for masking only the specific object records that meet your use case criteria, such as accounts in a particular region or contacts created after a specific date.
products:
  - Salesforce Platform
release: "264"
---
# Filter Object Records for Masking

Add object filters in masking policies in order that masking job processing selects for masking only the specific object records that meet your use case criteria, such as accounts in a particular region or contacts created after a specific date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

## Working with Object Filters

Use object filters in your in masking policies in order that masking job processing selects for masking only the specific object records that meet your use case criteria. For example, use a filter to mask only contacts located in the Canadian provinces of Quebec, Ontario, and Manitoba or only accounts that generate more than $2.5M in net revenue, or only medical equipment suppliers that deal with radio imaging diagnostic devices.

To add or edit a filter, first open a policy in Edit mode and select an object from the Objects panel. The selected object displays in the central area of the policy page. At the top right of the central area, click the currently available Add Filter button or Edit Filter button to open the Filter Records dialog.

Use the Filter Records dialog to define the filter. A filter is composed of filter logic and one or more filter conditions. During a masking job, Data Mask & Seed applies the filter to the object in order to select for masking only those object records that match the filter (your use case criteria).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important After you add at least one filter condition, the button label changes from Add Filters to Edit Filters. If you delete all filter conditions, the label changes back to Add Filters.

## Common Filter Use Cases

Use filters to mask only specific records contained in an object instead of masking all of the object's records. Here are several common use cases:

- Mask accounts (policy object Account) in specific regions or territories
- Mask contacts (policy object Contact) created after a specific date
- Mask opportunities (policy object Opportunity) with amounts above a threshold
- Mask object records where a certain field is blank (Is NULL)
- Mask object records where a certain field contains data (Is not NULL)

## Filter Records Dialog

The Filter Records dialog provides the following components that you use to add or edit an object filter:

- Filter Logic: From the field’s dropdown menu, select a filter logic option. The logic options are:
    - All conditions are met (AND) - masks records that match every filter condition. For example, Use this logic option to mask accounts in the Canadian province of Quebec with revenue greater than $1M.
    - Any condition is met (OR) - masks records that match at least one filter condition. For example, Use this logic option to mask accounts located in the states of New York, New Jersey, Pennsylvania or Connecticut.
- \+ Add Filter: Select this button to add a new, blank filter condition field. You will define the condition (see below Add Filter Condition). Select the + Add Filter button multiple times to add multiple, new filter condition fields.
    - To delete a filter condition, select the garbage can icon located to the right of the condition field.

Data Mask & Seed uses the selected filter logic to evaluate the filter conditions that you define and determine the applicable filter condition(s) that it uses to select matching object records for masking.

- **[Creating Masking Filter Conditions](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_creating_filter_conditions.htm&release=264.0.0&type=5)**  
    Add conditions to object record filters to narrow masking job results.