---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c9b36ae4e933ebefe987dd0f39244a0564d742e49597c3577bb18627c050efd
title: Manage Payout Calculations in Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_manage_payout_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_manage_payout_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f101d06dbe9d7862336401158ca36022a49714735daa99a46da31044417d73d
description: Aggregate transactions, transform orders, calculate rebate payouts, and perform other data processing operations by using Data Processing Engine (DPE). Automate the rebate payout calculation and processing by using flows. Process a large number of records in manageable chunks by using Batch Management. Clone and use the DPE templates, flow templates, and preconfigured batch jobs as-is, or extend them to meet your business needs.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Manage Payout Calculations in Rebate Management

Aggregate transactions, transform orders, calculate rebate payouts, and perform other data processing operations by using Data Processing Engine (DPE). Automate the rebate payout calculation and processing by using flows. Process a large number of records in manageable chunks by using Batch Management. Clone and use the DPE templates, flow templates, and preconfigured batch jobs as-is, or extend them to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

- **[How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5)**  
    Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.
- **[Calculate Rebate Payouts with Data Processing Engine](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_streamline_rebate_payout_calculations_with_dpe.htm&release=264.0.0&type=5)**  
    Use Data Processing Engine (DPE) definitions to transform data stored in various standard or custom objects in your org and to write back the results to a target object. Query, filter, and aggregate Transaction Journal records for rebate calculation. Choose the correct DPE definition for your use case. Clone and customize predefined definitions or create a definition, and then activate the definitions.
- **[Traceability with Rebate Member Aggregate Items](https://help.salesforce.com/s/articleView?id=xcloud.traceability_member_aggregate_items.htm&release=264.0.0&type=5)**  
    Transaction journals are linked to rebate member product aggregates through the Rebate Member Aggregate Item. This linkage provides visibility into the origin of total quantities and transaction amounts.
- **[Automate Rebate Payout Calculation Processes with Flows and Batch Management](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_orchestrate_rebate_payout_calculations.htm&release=264.0.0&type=5)**  
    Automate the rebate calculation process with configurable predefined flows. Schedule the flows at regular intervals. Use predefined flow actions to customize the rebate process as required. Configure an end-to-end orchestration flow to manage the rebate lifecycle. Use Batch Management capabilities to process a large number of filtered and aggregated transaction records in manageable chunks.