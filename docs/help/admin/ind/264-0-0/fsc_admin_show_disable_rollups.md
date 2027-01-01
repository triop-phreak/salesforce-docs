---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22436428c85bd7510f1c71a257d21fe8abcda9e927b00fc12bc52e43d3f6c55a
title: Manage Rollups to Accelerate Data Loads (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_show_disable_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_show_disable_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f63e333ee55959bf7c7f56f0c28b5023106dd1e518e46e953566e56f55ded9c0
description: Changes made through the user interface to a single Financial Account or Account Contact Relationship membership record trigger immediate RBL updates. Changes made via bulk operations or the Group Builder queue the updates which means that data loads more slowly when rollups and RBL are enabled. Before initiating insert or update operations, you can disable rollups to speed up data loading. You can control whether rollup-by-lookup rules or record rollups are queried and calculated for your org or for a specific profile or user.
products:
  - Financial Services
release: "264"
---
# Manage Rollups to Accelerate Data Loads (Managed Package)

Changes made through the user interface to a single Financial Account or Account Contact Relationship membership record trigger immediate RBL updates. Changes made via bulk operations or the Group Builder queue the updates which means that data loads more slowly when rollups and RBL are enabled. Before initiating insert or update operations, you can disable rollups to speed up data loading. You can control whether rollup-by-lookup rules or record rollups are queried and calculated for your org or for a specific profile or user.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Enable rollups during Financial Account delete operations to ensure that rollups are correctly calculated and updated on the target records.

1. From Setup, enter Custom Settings in the Quick Find box, then select **Custom Settings**.
2. Next to Wealth Application Config, click **Manage**.
3. Click **Edit** to modify the Default Organization Level Value setting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If a Default Organization Level isn’t defined, click **New** to define a new Default Organization Level Value.
4. Deselect **Enable Rollup Summary** and **Enable Group Record Rollup**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can temporarily disable the settings at your Default Organization Level Value, but enable them after completing the data load operation. You can also create or modify user- or profile-level settings in the Setup Owner related list below the Default Organization Level Value. For example, if you’re using an Integration User or profile for data loads with ETL tools, you can permanently disable the settings for the Integration User or profile using the Setup Owner related list.
5. Save your changes.
6. Insert and update Financial Accounts using Data Loader.
7. Select **Enable Rollup Summary** and **Enable Group Record Rollup**.
    
    This step is optional if you disabled the settings only for a user or profile.
8. Run **GroupAssignmentBatchable**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important
    
    If you deselect the **Enable Rollup Summary** setting, new and modified financial accounts are not displayed or modified on the Group and Household related lists. After you run a **GroupAssignmentBatchable** job, the household financial account related lists display the Financial Account records at the household level.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note
    
    If you enabled the new Record Rollup Optimization (Beta) org preference, use the new **HouseholdAssignmentBatchable** batch job instead of **GroupAssignmentBatchable** to roll up records in batches.
9. Run **RunRBLBatchable**.
10. Save your changes.