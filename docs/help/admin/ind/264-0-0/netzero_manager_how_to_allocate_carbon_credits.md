---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f86cfbab73291eda07c65fa768acbe6ccd885c753303f80279eb3b45f8542206
title: How to Allocate Carbon Credits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_to_allocate_carbon_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_to_allocate_carbon_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55bf164841cd96cd8fa23aee8c10082c81b8ec90ebeea1c7c5cb0a4edec59aab
description: Allocate your purchased carbon credits against a specific emissions activities level.
products:
  - Net Zero
release: "264"
---
# How to Allocate Carbon Credits

Allocate your purchased carbon credits against a specific emissions activities level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the high-level steps that are required to effectively allocate carbon credits:

![Steps to allocate carbon credits](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/carbon_credit_management_flow.png)

1. Net Zero Cloud Manager can create an inventory of emissions across your company’s assets and procurement activities for a year to provide the total annual emissions inventory. See [Set Emissions Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_emissions_inventory.htm&release=264.0.0&type=5 "An emissions inventory is the accounting of emissions from a source for a certain period. Science-based targets (SBTs) are developed according to the emissions inventory of the base year, which is the year from when you want to set targets. You can create one emissions inventory record for an account for a specific year. However, you can aggregate emissions across your company’s assets and procurement activities for a year to provide the total annual emissions inventory.").
2. Net Zero Cloud Manager can prioritize emissions activities that must be offset.
3. Corporate buyers can identify carbon credit projects and purchase carbon credits from the marketplace.
4. Net Zero Cloud Manager can create the carbon credit project records for the projects that were identified by the corporate buyers. See [Manage Carbon Credits](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_carbon_credits.htm&release=264.0.0&type=5 "Manage your carbon credits by creating a carbon credit project and creating a sustainability credit record.").
5. Net Zero Cloud Manager can create the sustainability credit records for the carbon credits purchased.
6. Net Zero Cloud Manager can allocate carbon credits against annual emissions inventory to offset the emissions. See [Allocate Carbon Credits](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_carbon_credits.htm&release=264.0.0&type=5 "Create a record for how the carbon credits, or sustainability credits, are allocated by your organization to offset your emissions.").
7. Net Zero Cloud Auditors can view the embedded dashboard for the carbon credit allocation.