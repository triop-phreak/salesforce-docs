---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdaf10857397a3154d155d5586b5e0aea5fbbe7d86f1395207df12c67464be26
title: Use Run Rules to Recalculate Rollups by Lookup (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_run_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d2f5386913b6979f7b9901270905aef2e8bcef2bd099e7f77caaf489029aacf
description: Use Run Rules on the Rollup By Lookup Configurations tab to run recalculations.
products:
  - Financial Services
release: "264"
---
# Use Run Rules to Recalculate Rollups by Lookup (Managed Package)

Use Run Rules on the Rollup By Lookup Configurations tab to run recalculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To recalculate rollup summaries for a small subset of data, either modify the underlying Financial Accounts or modify the Account Contact Relationship.

To recalculate the RBL summaries from the UI.

1. From the App Launcher, find and select **Rollup By Lookup Configurations**.
2. Change the list view to **All**.
3. Click **List View Controls** ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/lex_setup_gear.png).
4. Click **Select Fields to Display**.
5. Under Available Fields, select **Active**, and add the selected field to **Visible Fields**.
6. Save your changes.
7. Select RBL rule(s) to be re-calculated from the list view.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Note: Activate RBL rules before you run them.
8. Click **Run Rules**.