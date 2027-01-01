---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82638d1abc7eaaa0c9e42314aa3d42a0d35d930d27323d3b43be3b4e12dd45ff
title: Connectors for Salesforce and Third-Party Data in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74a85a65a0546aa61f89e3e98a47b6f3a6ab1500a3698a16a07c7b65c4280130
description: Sync data from objects and fields in Salesforce or third-party providers for use Salesforce Spiff. Connector fields in Spiff represent the fields synced from the source data, versus calculated fields created in Designer.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Connectors for Salesforce and Third-Party Data in Salesforce Spiff

Sync data from objects and fields in Salesforce or third-party providers for use Salesforce Spiff. Connector fields in Spiff represent the fields synced from the source data, versus calculated fields created in Designer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

You can make these configurations in any connector.

- Turn object syncing on or off
- Turn off syncing for unused fields

You can make these configurations in Salesforce data only.

- Rename objects
- Resync individual objects
- Back-date an object sync
- Resync the whole connector

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)

Tip A connector can sync multiple objects, some with hundreds of fields not needed for commission logic or showing information. Instead of filling the system with too much data, sync only the fields needed for calculation or display.

- **[Recommended Data Mapping Prerequisite for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_mapping.htm&release=264.0.0&type=5)**  
    Before you import data from Salesforce or a third-party data source into Salesforce Spiff, create a data mapping spreadsheet that lists all objects and fields that you plan to sync. Make sure that you collaborate with all required stakeholders and receive approval for your design before you set up the connectors and sync data.
- **[Salesforce Connectors in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_salesforce.htm&release=264.0.0&type=5)**  
    Sync data from Salesforce objects and fields for use within Salesforce Spiff. Set up connectors for up to five Salesforce orgs, sync data, and manage users between Salesforce and Spiff.
- **[Third-Party Data Integration in Salesforce Spiff with Workato Recipes](https://help.salesforce.com/s/articleView?id=sales.spiff_workato.htm&release=264.0.0&type=5)**  
    All third-party data integrations in Salesforce Spiff, other than the default Spiff import option and default Salesforce connector, are managed through Workato, an iPaaS tool. With Workato, you can export, transform, and load data from one system to another.
- **[Manage Connector Field Syncing in Salesforce Spiff Designer](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_designer.htm&release=264.0.0&type=5)**  
    Sync or unsync objects and their fields from your data source in Salesforce Spiff Designer.
- **[Integrate Slack with Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_slack.htm&release=264.0.0&type=5)**  
    To let Salesforce Spiff users receive notifications for comments and approvals in their flow of work, set up an integration with Slack.
- **[Embed Salesforce Spiff in a Salesforce Page](https://help.salesforce.com/s/articleView?id=sales.spiff_embed.htm&release=264.0.0&type=5)**  
    Help sales reps track progress toward commission goals directly where they manage deals. Embed Salesforce Spiff in a Visualforce page `iframe` so that your Spiff and Salesforce users can more easily focus on their flow of work without changing browser tabs.