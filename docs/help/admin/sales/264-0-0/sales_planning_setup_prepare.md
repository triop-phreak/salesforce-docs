---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92408a64608394a4def93c5d37f54a3c214199707c95bc064efc507c5e762b71
title: Preparing for Sales Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_planning_setup_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00be59002bbd8f1ce7e1016b61cdc4fc9e0709ff41b50f25f441a7f18a2be9c8
description: Get systems, processes, and people in place before you import data and create your plans in Sales Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Preparing for Sales Planning

Get systems, processes, and people in place before you import data and create your plans in Sales Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

1. **[Install Sales Planning](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_install.htm&release=264.0.0&type=5)**  
    Access the Sales Planning and Territory Planning managed packages and then install them before you grant your stakeholders permissions.
2. **[Establishing Permissions for Sales Planning](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_permission_sets.htm&release=264.0.0&type=5)**  
    Authorize teammates for administering Sales Planning, managing sales plans, and contributing to or viewing areas of sales plans.
3. **[Designate an OAuth User](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_oauth_designation.htm&release=264.0.0&type=5)**  
    Assign yourself or a colleague as the OAuth user. Sales Planning processes data management and optimizations through the OAuth user. That way, nobody’s affected during intensive system processing.
4. **[Add Trusted IP Ranges to the OAuth User’s Profile](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_trusted_ip_ranges.htm&release=264.0.0&type=5)**  
    If your org enforces IP restrictions, add the trusted IP ranges to the OAuth user’s profile so that your org can reach the backend services required by Sales Planning and Salesforce Maps products.
5. **[Turn On Data Pipelines and Set Up Data Templates](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_data_pipelines.htm&release=264.0.0&type=5)**  
    Give stakeholders who participate in the planning process authority to create and update key components of Sales Planning through Salesforce Data Pipelines.
6. **[Creating Datasets](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_datasets.htm&release=264.0.0&type=5)**  
    Create datasets with Salesforce data so that you plan for segmentation, territories, and quota targets in Sales Planning.