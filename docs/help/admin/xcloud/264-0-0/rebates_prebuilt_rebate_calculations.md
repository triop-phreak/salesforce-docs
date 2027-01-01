---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d360862b489394ce12e99b062bfe71d0967039004565bbaf3bb29244dd56844d
title: Check Rebate Calculations Using a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_prebuilt_rebate_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95d5494f8943d019985e5bb1a05dcca721c4fac97e7015c0956f2a26310eab91
description: Eliminate guesswork and rework by checking which transactions are considered in the rebate calculations by the Rebate Orchestration flow. Use the Check Rebate Calculations prebuilt app to quickly run a screen flow and find out which Transaction Journal records qualify for the final payout for a specific rebate member enrolled in a rebate program, and for a specific payout period. You can also find out which rebate types are applied to the transactions that qualify for payout.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Check Rebate Calculations Using a Flow

Eliminate guesswork and rework by checking which transactions are considered in the rebate calculations by the Rebate Orchestration flow. Use the Check Rebate Calculations prebuilt app to quickly run a screen flow and find out which Transaction Journal records qualify for the final payout for a specific rebate member enrolled in a rebate program, and for a specific payout period. You can also find out which rebate types are applied to the transactions that qualify for payout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note The Check Rebate Calculations app only works for standard rebate programs. You can’t use this app for ship-and-debit rebate programs.

- **[Prework for Using the Check Rebate Calculations Prebuilt App](https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations_prereqs.htm&release=264.0.0&type=5)**  
    Complete these tasks before you deploy and use the Check Rebate Calculations prebuilt app.
- **[Install the Rebate Transaction Qualification Check Package](https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations_package.htm&release=264.0.0&type=5)**  
    To get access to the screen flow for the Calculate Forecasts for Accounts in a Hierarchy prebuilt app, first install the Rebate Transaction Qualification Check package in Salesforce. You can clone and customize the Rebate Transaction Qualification Check flow as per your business requirements.
- **[Use the Check Rebate Calculations Flow](https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations_use.htm&release=264.0.0&type=5)**  
    Run the Check Rebate Calculations screen flow to see the list of rebate types and the related transaction journals that are eligible for payout. Based on the results, you can understand how the rebate orchestration flow calculates the payout because you already know the type of transactions that qualify for a specific period. The flow also helps you identify whether the rebate program, the rebate types and their benefits, or the payout period is active or not.