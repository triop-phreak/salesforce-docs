---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4494206a69fdd6a7f2f2582e3eefcc4c7a0361aa71a2da717a819bbb4b4c5641
title: Automate Rebate Payout Calculation Processes with Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_automate_payout_calculation_with_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_automate_payout_calculation_with_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea4ae85ed9d0d7218681d1c654a4f11f8a2ba30a0c26247e761868fde1b98141
description: Automate the end-to-end rebate calculation lifecycle on Data Cloud using the configurable, predefined orchestration flow, Manage Rebate Payout and Accrual Calculations. You can clone this flow, customize it to meet your business needs, and schedule it to run at regular intervals. Each run handles continuous data aggregation and incremental payout updates as new transactions are ingested. When a period's Payout Calculation Date is reached, post-calculation actions finalize values, update records across Program Rebate Type Payout Source, Program Rebate Type Payout, and Rebate Program Member Payout, and set the payout and period statuses to Calculated and Closed.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Automate Rebate Payout Calculation Processes with Flows

Automate the end-to-end rebate calculation lifecycle on Data Cloud using the configurable, predefined orchestration flow, Manage Rebate Payout and Accrual Calculations. You can clone this flow, customize it to meet your business needs, and schedule it to run at regular intervals. Each run handles continuous data aggregation and incremental payout updates as new transactions are ingested. When a period's Payout Calculation Date is reached, post-calculation actions finalize values, update records across Program Rebate Type Payout Source, Program Rebate Type Payout, and Rebate Program Member Payout, and set the payout and period statuses to Calculated and Closed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

## Prerequisites

Before using the orchestration flow, activate the Rebate Calculations Post Processing DPE definition:

- From **Setup**, enter Data Processing Engine in the Quick Find box and select it.
- Select **Rebate Calculations Post Processing** and click **Save As**.
- Enter a name (retaining the default API name Rebate\_Calculations\_Post\_Processing is recommended). If you change the API name, update the BatchCalcJobDefinitionName variable in the Run Rebate Post Payout Actions flow with the new API name.
- Save and activate the definition.

## Manage and Customize Flow Templates

Always clone the out-of-the-box orchestration flow template (Manage Rebate Payout and Accrual Calculations) rather than running the predefined flow directly. This ensures future release updates to the template will not overwrite or disrupt active calculation runs.

- Clone and Customize: Clone the provided flow template, customize actions or Data Processing Engine definitions as needed, and activate it. (Alternatively, build a flow from scratch using required flow actions and DPE definitions).
- Schedule: Schedule your activated flow to run at regular intervals to process all active batch transforms continuously at scale.

## Additional Learning Resources for Flow Builder

Check out these resources to learn how to best use Flow Builder.

 
| Resource | Information Available |
| --- | --- |
| [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&language=en_US&type=5) | A topic that helps you get familiar with the Flow Builder’s requirements and user interface. |
| [Flow Concepts](https://help.salesforce.com/s/articleView?id=sf.flow_concepts.htm&language=en_US&type=5) | Information about what a flow is made of and how it’s different from workflow rules. |
| [Build a Simple Flow](https://trailhead.salesforce.com/en/content/learn/projects/build-a-simple-flow?trail_id=automate_business_processes) | A Trailhead project that helps you use the Flow Builder. |
| [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&language=en_US&type=5) | A task topic on how to run data processing engine definitions with flows. |
| [Flow Best Practices](https://help.salesforce.com/s/articleView?id=platform.flow_prep_bestpractices.htm&language=en_US&type=5) | Information about how to improve your experience in building and managing flows. |
| [Troubleshoot Flows](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_email.htm&language=en_US&type=5) | Information about how to resolve issues with flows. |