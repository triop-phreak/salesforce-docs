---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6f4749250b9ec465083cbfd08ac4a2b72518271903ace99113f562ea233a23d
title: Import of Your External Stationary Asset Data into CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_stationary_asset_external_data_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_stationary_asset_external_data_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 018669e948b494e240183362344af546a95816703590c799d86a67ba8bceb627
description: Import external stationary asset data into CRM Analytics by using one of these ways.
products:
  - Net Zero
release: "264"
---
# Import of Your External Stationary Asset Data into CRM Analytics

Import external stationary asset data into CRM Analytics by using one of these ways.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Create a remote connection to import your external stationary asset data into CRM Analytics. Then, use the External Stationary Asset Data template to sync the external stationary asset data with CRM Analytics.
- Import your external stationary asset data into CRM Analytics by using a CSV file. Then, use the generated CRM Analytics dataset as an input in the example and prediction recipes. Make sure that the field labels in the file match the feature names mentioned in [External Stationary Asset Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_stationary_asset_external_data.htm&release=264.0.0&type=5 "Include external stationary asset features that are used by the Einstein Discovery model to generate carbon emission and fuel consumption predictions for your stationary assets.").
    
    When you create an app using the Stationary Asset Energy Consumption template for the second time or later, use the initial dataset that you created from the CSV file.