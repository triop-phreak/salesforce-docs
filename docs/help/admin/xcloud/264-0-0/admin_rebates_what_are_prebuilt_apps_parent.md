---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36c266b3d17eaea46d3085594f2e468d9cea66764f8bc85a1a515094cbae07f6
title: What Are Prebuilt Apps for Rebate Management?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_what_are_prebuilt_apps_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_what_are_prebuilt_apps_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 157589c27601a9daeab17f3dc69e7cb7a9e54c97ab9c1f5f4a0195ccda09cd48
description: Use prebuilt apps tailored for Rebate Management to implement custom business use cases. While some prebuilt apps can be deployed directly into a production or sandbox org as managed packages, for others, you can create a package in the learning trial org and install that package into your own org.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# What Are Prebuilt Apps for Rebate Management?

Use prebuilt apps tailored for Rebate Management to implement custom business use cases. While some prebuilt apps can be deployed directly into a production or sandbox org as managed packages, for others, you can create a package in the learning trial org and install that package into your own org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

All prebuilt apps are automatically available in the learning trial org. See [Get Your Own Trial Org for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_trial_org.htm&release=264.0.0&type=5 "Get hands-on experience with Rebate Management features through proof-of-concept and guided self-exploration for 30 days via a trial org.") to sign up for a trial org and use the prebuilt apps directly.

When you deploy the prebuilt apps into your org, make sure you have the required licenses and permissions for Rebate Management in your org.

Review the list of prebuilt apps in Rebate Management.

  
| Prebuilt App | Description | Learn More |
| --- | --- | --- |
| Data Processing Engine Edits for Rebates | Quickly map the group and aggregate fields for the Aggregate Payouts by Member with Aggregate Item Details data processing engine (DPE) definition. | [Simplify Data Processing Engine Edits to Group and Aggregate Data](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_easy_dpe_edit_parent.htm&release=264.0.0&type=5 "The Data Processing Engine Edits for Rebates prebuilt app helps you quickly map fields between Transaction Journal and Rebate Member Product Aggregate. Typically, you manually edit multiple nodes in a Data Processing Engine (DPE) definition to map similar fields on both objects. With this prebuilt app, you can use a point-and-click solution to map the group and aggregate fields for the Aggregate Payouts by Member with Aggregate Item Details definition. The app also helps you download the modified Data Processing Engine definition file. You can simply upload the modified file in the DPE builder to update the definition.") |
| Data Processing Engine Debug | Get the count of records that pass through the nodes of a DPE definition to enhance your DPE definitions. Visualize a DPE definition to get a deeper understanding of its structure. | [Debug Your Data Processing Engine Definitions for Rebate Management](https://help.salesforce.com/s/articleView?id=xcloud.rebates_dpe_debug_app.htm&release=264.0.0&type=5 "Use the Data Processing Engine Debug prebuilt app to add debug nodes to Data Processing Engine (DPE) definitions, and visualize the connections of nodes in a DPE definition. You can add debug nodes to specific nodes in a DPE definition to track the number of records processed by that node in a DPE definition. You can also get a visual representation of a DPE definition that shows how each node is connected with other nodes. The Data Processing Engine Debug app helps you monitor a DPE definition’s performance and plan customizations.") |
| Check Rebate Calculations | Find out which transaction records qualify for rebate payout calculations in advance before the scheduled orchestration flow runs. Use a screen flow to select a rebate program, a member, and a specific period and quickly check whether all records are active. After you submit the selections, you can view a list of up to 20 sample transactions that qualify for payout calculation. | [Check Rebate Calculations Using a Flow](https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations.htm&release=264.0.0&type=5 "Eliminate guesswork and rework by checking which transactions are considered in the rebate calculations by the Rebate Orchestration flow. Use the Check Rebate Calculations prebuilt app to quickly run a screen flow and find out which Transaction Journal records qualify for the final payout for a specific rebate member enrolled in a rebate program, and for a specific payout period. You can also find out which rebate types are applied to the transactions that qualify for payout.") |