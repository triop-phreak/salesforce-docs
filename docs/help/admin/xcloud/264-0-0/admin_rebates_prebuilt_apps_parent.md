---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 196622955224713007e0d7cf79aa4785d35f44e3d6cc8c30754fd04326745002
title: Extend Rebate Management with Prebuilt Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_prebuilt_apps_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_prebuilt_apps_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d5aeaf60095f9614465d4a277cf6bd98f8b5b7bbc54204f1737cb76182931b8
description: Use prebuilt apps for Rebate Management to get started with your implementation. These apps include custom metadata, permission sets, Data Processing Engine templates, flow templates, and more. While you can easily access these apps using the Manufacturing Cloud learning trial org, the apps can be extended for other industry-specific implementations using Rebate Management.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Extend Rebate Management with Prebuilt Apps

Use prebuilt apps for Rebate Management to get started with your implementation. These apps include custom metadata, permission sets, Data Processing Engine templates, flow templates, and more. While you can easily access these apps using the Manufacturing Cloud learning trial org, the apps can be extended for other industry-specific implementations using Rebate Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_important.png)

Important The Manufacturing Cloud and Rebate Management Prebuilt Apps is a Non-SFDC Application as defined under, and subject to the terms of, your Main Services Agreement (f/k/a the Master Subscription Agreement) with Salesforce. https://www.salesforce.com/company/legal/agreements.jsp

- **[What Are Prebuilt Apps for Rebate Management?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_what_are_prebuilt_apps_parent.htm&release=264.0.0&type=5)**  
    Use prebuilt apps tailored for Rebate Management to implement custom business use cases. While some prebuilt apps can be deployed directly into a production or sandbox org as managed packages, for others, you can create a package in the learning trial org and install that package into your own org.
- **[Simplify Data Processing Engine Edits to Group and Aggregate Data](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_parent.htm&release=264.0.0&type=5)**  
    The Data Processing Engine Edits for Rebates prebuilt app helps you quickly map fields between Transaction Journal and Rebate Member Product Aggregate. Typically, you manually edit multiple nodes in a Data Processing Engine (DPE) definition to map similar fields on both objects. With this prebuilt app, you can use a point-and-click solution to map the group and aggregate fields for the Aggregate Payouts by Member with Aggregate Item Details definition. The app also helps you download the modified Data Processing Engine definition file. You can simply upload the modified file in the DPE builder to update the definition.
- **[Check Rebate Calculations Using a Flow](https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations.htm&release=264.0.0&type=5)**  
    Eliminate guesswork and rework by checking which transactions are considered in the rebate calculations by the Rebate Orchestration flow. Use the Check Rebate Calculations prebuilt app to quickly run a screen flow and find out which Transaction Journal records qualify for the final payout for a specific rebate member enrolled in a rebate program, and for a specific payout period. You can also find out which rebate types are applied to the transactions that qualify for payout.
- **[Debug Your Data Processing Engine Definitions for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.rebates_dpe_debug_app.htm&release=264.0.0&type=5)**  
    Use the Data Processing Engine Debug prebuilt app to add debug nodes to Data Processing Engine (DPE) definitions, and visualize the connections of nodes in a DPE definition. You can add debug nodes to specific nodes in a DPE definition to track the number of records processed by that node in a DPE definition. You can also get a visual representation of a DPE definition that shows how each node is connected with other nodes. The Data Processing Engine Debug app helps you monitor a DPE definition’s performance and plan customizations.

#### See Also

- [Extend Manufacturing Cloud with Prebuilt Apps](https://help.salesforce.com/s/articleView?id=ind.mfg_extend_prebuilt_assets.htm&type=5&language=en_US)