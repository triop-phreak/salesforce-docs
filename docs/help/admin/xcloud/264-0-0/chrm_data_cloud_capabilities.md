---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb2b877c77c16388b538e207ddb5356f3ab073722353d714c7c35bd2a2182ffa
title: Capabilities of Data Cloud in Channel Revenue Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30842f50c3be1ebd93ba1bf00fed62cadd597f96d54ed74798bfa97c13fec93f
description: Use Data Cloud with Channel Revenue Management to process high-volume incentive data, power analytics dashboards, and run scalable calculations. Connect your rebate, channel inventory, stock rotation, and accrual data to Data Cloud to offload complex processing from your Salesforce org and give finance and operations teams visibility into financial commitments.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Capabilities of Data Cloud in Channel Revenue Management

Use Data Cloud with Channel Revenue Management to process high-volume incentive data, power analytics dashboards, and run scalable calculations. Connect your rebate, channel inventory, stock rotation, and accrual data to Data Cloud to offload complex processing from your Salesforce org and give finance and operations teams visibility into financial commitments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Stream Rebate Data for Tableau Next Analytics by Using Data Kits

Use the Channel Revenue Management data kit to stream rebate program data from your Salesforce Core org to Data Cloud. By mapping rebate program definitions to standard data model objects (DMOs), you get a unified data foundation that powers Tableau Next dashboards for multi-dimensional analytics and real-time business intelligence.

## Scale Incentive Processing with Data Cloud Engine

Manufacturers handling high-volume operations such as rebates, stock rotation, and channel inventory require a robust processing engine capable of large-scale data transformation. By executing Data Processing Engine (DPE) definitions within Data Cloud, you can:

- Process at scale: Support complex incentive processing with significantly higher speed and efficiency.
- Offload execution payloads: Shift processing workloads entirely to Salesforce's big data cluster infrastructure.
- Prevent time-outs: Transform millions of transaction rows simultaneously without triggering standard transaction limits or time-outs.

For a complete list of DPE definitions available in Channel Revenue Management, see [Data Processing Engine Definitions in Channel Revenue Management](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_dpe_definitions.htm&release=264.0.0&type=5 "Data Processing Engine (DPE) definitions power the calculations that drive rebate, channel inventory, stock rotation, and accrual processing in Channel Revenue Management. Some definitions were originally built for CRM Analytics and can be migrated to run on Data Cloud for improved performance and scale. Others are purpose-built for Data Cloud and require no migration.").

## Run Advanced Accrual Calculations on Data Cloud

To run advanced accrual calculations on Data Cloud, deploy the Accrual and Payout Engine data kit. This data kit is separate from the Channel Revenue Management data kit:

- The Channel Revenue Management data kit creates the data streams and DMOs for ingesting rebate program data into Data Cloud.
- The Accrual and Payout Engine data kit creates the Data Lake Objects (DLOs) that the calculation engine reads from and writes to during accrual processing.

When a rebate program's Execution Type is set to Advanced, the six DPE definitions run entirely within Data Cloud's batch transform infrastructure, improving performance and eliminating org-level processing limits. For setup and configuration, see [Manage Accrual Calculations in Rebate and Accrual Management Advanced](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_manage_accrual_calculations.htm&type=5&language=en_US).