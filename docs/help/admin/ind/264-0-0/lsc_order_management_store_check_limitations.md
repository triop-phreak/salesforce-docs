---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a68c054218c08d2863f4354146fe69978d9dcc8c7b2acc1f3254699d90be8ef
title: Considerations for Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ee814ba970844fb8853dcab084584416d38dd8837ff3ba910101ac0bce8e9c0
description: Review these considerations before you configure targets, action plan templates, and product assignments for store check.
products:
  - Life Sciences
release: "264"
---
# Considerations for Store Check

Review these considerations before you configure targets, action plan templates, and product assignments for store check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Targets at the Assortment Level

The Retail Store KPI object links to Assortment Product, not to individual stores. As a result, you set targets at the assortment level rather than for a specific store.

To set store-specific targets, create separate assortments for each store tier, such as Tier 1, Tier 2, and Tier 3, with a different set of targets for each. This approach lets you vary targets across stores for the assigned assortments.

Task Visibility in Action Plan Templates

Action Plan Templates (APTs) don't support conditional logic for task visibility. Every task in an assigned APT appears for all products in the assortment it's assigned to — reps can't hide or show tasks based on previous answers.

To vary tasks by product or scenario, create multiple assortments, each with a different APT and store assignment.

Profile-Level Task Visibility

APTs don't support profile-level task visibility. Every user with access to a template's assigned assortment sees the same set of tasks — you can't show a different subset of tasks to different profiles within one template.

Anomaly Detection Limitations by Data Type

Anomaly detection isn't supported for assessment indicators with the Text data type.

If your comparison rule depends on anomaly detection, avoid Text for that indicator. However, Life Sciences Cloud supports the Text data type for an Assessment Indicator Definition.

Formula and Calculation Support for KPIs

KPIs don't support built-in formula fields, so you can't configure a KPI to calculate automatically from other fields. For example, deriving share of shelf from facing counts.

Perform these calculations in your mobile app logic or in a downstream analytics layer. This requires custom development.

Action Plan Template Assignment to Assortments

An Action Plan Template Assignment links to an assortment, or optionally to a store assortment. Every store that uses the assortment receives the same APT, so you can't assign different tasks to individual stores within one assortment.

To give different stores different tasks, create separate APTs and assign each one to a different assortment or store assortment.

Action Plan Template Activation Timing

APT assignments don't support scheduled activation or deactivation. Adding or removing an assignment is a manual process — assignments don't turn on or off automatically based on a date.

To automate activation timing, build custom automation, such as a scheduled job, that adds or removes APT assignments on your schedule.

Bulk Assignment of Products to Assortments

The Store Check UI doesn't support bulk assignment of products to assortments, so large-scale setups require more than point-and-click configuration.

For large volumes, use Salesforce Data Loader with a CSV template, or build a custom tool using the API, to assign products to assortments in bulk.

Maximum Columns Per Tab

A Store Check execution page tab supports a maximum of 25 columns, combining both Assessment Indicator Definition columns and columns for object fields, such as Product or Assortment fields.

Object field columns are shown first and then the columns for Assessment Indicator Definitions. But, since only 25 columns are shown, columns for Assessment Indicator Definitions gets the priority. For example, if you create 25 Assessment Indicator Definitions and make them available to store check, only the Assessment Indicator Definitions are shown and not the object field columns.

Configure column selection through the assortment product field set and product field set in Admin Console general settings to keep your column count consistent — and under the limit — across every task that shares the same object. The assortment product field set drives the column selection, and the product field set shows addition details for products.

Track Accounts as Stores

Store Check tracks stores as accounts, and not as a separate Retail Store record type. This keeps store check consistent with visit and order, which are also account-based, and with how Life Sciences Cloud represents healthcare providers as account records.