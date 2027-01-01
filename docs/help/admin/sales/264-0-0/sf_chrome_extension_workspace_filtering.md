---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5cf4ee3c7e27bd9be5285f6e15782fbeeeea7d19014d2ddef76b090c840e90e
title: Filter Records in Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sf_chrome_extension_workspace_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sf_chrome_extension_workspace_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cee664b64b606e5cd3bd07def562da806eb3f5cdf9a688b1a4af8fea3b3c056
description: You can view, sort, filter, and edit your leads, opportunities, contacts, and accounts in the Workspace list experience. Set up your workspaces with filters so that you can immediately start working with the relevant records.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Filter Records in Workspace

You can view, sort, filter, and edit your leads, opportunities, contacts, and accounts in the Workspace list experience. Set up your workspaces with filters so that you can immediately start working with the relevant records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud</td></tr></tbody></table>

Filtering data lets you focus on the records that matter most and keeps your workspace responsive. Workspaces with fewer than 2,000 records work fastest.

Filtering happens in two places in workspace.

- When a workspace opens, filters set in the Manage Workspace window are applied to the records that are retrieved from the database. No matter what filters are used, no more than 2,000 records are displayed.
- In a workspace list view, after the workspace is opened, you can filter the records that are already there, to focus on the data you’re interested in. This filtering searches through the records that have already been filtered when the workspace was created.

Filter, search, and update records directly in each Workspace list.

## Filter What’s Retrieved From the Database

To determine which records are shown from the database in workspace, click **Manage Workspace**.

![Manage Workspace window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/salesforce_chrome_extension/sf_chrome_extension_workspace_filtering_modal.png)

Decide how to filter your records.

- Pick the columns to display (1), so that you can filter and sort on them later.
    
    Choose columns from opportunity, account, contact, lead, case, contract, and custom entities.
- Decide if you want to see all records you have access to, or just records that you own (2).
- Add filters based on field values (3). For example, you want to see all the records that close on a certain date, or next week. At the bottom of this section you can see the number of records that will be returned, based on the filters you’ve applied.
- Choose how you want to sort your list of records. (4)

Filters work together to narrow down your records. Therefore, it doesn’t matter what order you put the filters in. Some people call this kind of filtering an “AND” filter instead of an “OR” filter.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Note: You can quickly see your workspace’s filters in a summary at the top of the workspace.

## Filter Just the Records in Workspace

After records have been retrieved from your database, they appear in the workspace. You can filter your workspace records from the workspace list view. These filters are applied to the records that are already in the workspace only. Adding or changing a filter in a workspace doesn’t cause new records to appear. Instead, these filters change which records are visible in a workspace.

For example, let’s say that your workspace list contains around 1,700 records. Now you want to find all the records about Amazon.

In the Account ID field, start typing Am. Only records whose Account ID starts with “Am” display.

Add additional filters, such as which stage the opportunity is in, to continue narrowing the list of records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example For example, let’s say that your workspace list contains around 1,700 records. Now you want to find all the records about Amazon.

![Start to filter your records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/salesforce_chrome_extension/sf_chrome_extension_workspace_filtering_1_filter.png)

In the Account ID field, start typing Am. Only records whose Account ID starts with “Am” display. Add additional filters, such as which stage the opportunity is in, to continue narrowing the list of records.

![Narrow the number of records with two filters.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/salesforce_chrome_extension/sf_chrome_extension_workspace_filtering_2_filters.png)