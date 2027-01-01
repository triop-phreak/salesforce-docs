---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff39f76ea7f538c2c062e0c97b9cc9a5c5a0197ebf4d784576235f6ff5fecbef
title: Customize Pipeline Forecast Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_customizing_forecasts_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_customizing_forecasts_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d1d358ae84793a09e38891ed88f84ff812a86866cab4c78c6047bbbff1feb8c
description: A forecast category is the category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed. Salesforce admins can add a Most Likely category in Lightning Experience and rename categories in both single category rollups and cumulative category rollup scenarios.
products:
  - Sales Cloud
release: "264"
---
# Customize Pipeline Forecast Categories

A forecast category is the category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed. Salesforce admins can add a Most Likely category in Lightning Experience and rename categories in both single category rollups and cumulative category rollup scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Renaming forecast categories in cumulative rollups available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note You can't delete or deactivate standard forecast categories.

## Rename Categories in Single Category Rollups

If you select single category rollups, update category names in the Opportunity object in Object Manager.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_important.png)

Important Don't change the API names of the forecast category picklist values. Changing the API names create forecast calculation inconsistencies and produces incorrect results.

1. From Setup, open the Object Manager and access the Opportunity object.
2. Go to Fields & Relationships and select **Forecast Category**.
3. In the Forecast Category Picklist Values section, click **Edit** next to the category you want to rename.
4. Enter the updated name and save your changes.

## Rename Categories in Cumulative Rollups

If you select cumulative category rollups, update category names on the Forecast Settings page in Salesforce Setup.

1. From Setup, in the Quick Find box, enter Forecasts Settings, and then select Forecasts Settings.
2. In the Manage Forecast Rollups section, click Edit.
3. Ensure that Cumulative category rollups is selected.
4. Enter new category names in the table and save your changes.

## Add the Most Likely Forecast Category

To classify opportunities as most likely to close, add the Most Likely forecast category.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Once you add the Most Likely category, you can't delete or deactive it.

1. From Setup, open the Object Manager and access the Opportunity object.
2. Go to Fields & Relationships and select **Forecast Category**.
3. In the Forecast Category Picklist Values section, click **New**.
4. Add the label, API name, and select Most Likely as the Status Category.

Most Likely is now included as a Forecast Category picklist value on opportunities. After you map Most Likely to one or more opportunity stages, it appears as a column between Best Case and Commit on the forecasts page.

#### See Also

- [Manage Opportunity-Stage-to-Forecast-Category Mappings for Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5&language=en_US)
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)