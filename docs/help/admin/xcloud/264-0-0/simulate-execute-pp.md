---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff00ff7bd117dbdcb8195ab6c9231fcd63cc488e45a993d7b54839f694a7ef6f
title: Simulate and Execute Price Protection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/simulate-execute-pp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.simulate-execute-pp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 709018b6270a0c8a80a0cbfa3f8674814182f07b14a4db893904d34901986c93
description: Manage end-to-end price change detection and execution to ensure accurate Price Protection for partner-held inventory, including the creation of PPE and PPELI records and generation of partner claims..
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Simulate and Execute Price Protection

Manage end-to-end price change detection and execution to ensure accurate Price Protection for partner-held inventory, including the creation of PPE and PPELI records and generation of partner claims..

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with Price Protection enabled.</td></tr></tbody></table>

#### See Also

- [DPE - Create, Update, or Delete PPE/PPELI Based on Detected Changes](https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-dpe-template.htm&release=264.0.0&type=5 "Price Protection has a Data Processing Engine (DPE) that helps you transform data that’s available in your Salesforce org and writes back the transformation results as new or updated records. You can transform the data for standard and custom objects using Data Processing Engine definitions. After you set up a Data Processing Engine, you can use a flow to run it. Each run can be tracked using Monitor Workflow Services.")
- [Flow - Batch Update New Price for Price Protection for Price Protection](https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-batch-flow.htm&release=264.0.0&type=5 "The Batch Update New Price for Price Protection flow automates the process of updating the new prices for Price Protection Execution Line Items in bulk to ensure that the latest pricing information is applied consistently across all relevant records, reducing manual effort and potential errors.")

## Detect and Register Price Changes

Quickly identify and handle product price changes for inventory held by partners to ensure accurate Price Protection.

1. Go to the Product Detected Price Change tab.
2. Create a new record with:
    
    - Product
    - Old Price
    - New Price
    - Effective Date
3. Save the record to initiate the change tracking.

## Run Data Processing Engine (DPE) Process

Filter the inventory based on the detected price change to create/modify Price Protection Execution Line Items (PPELI) using business rules.

1. Access **Data Processing Engine** in Setup.
2. Locate the process **Create, Update, or Delete PPE/PPELI Based on Detected Changes**.
3. Clone and activate the DPE and run it. You can monitor the process in **Monitor Workflow Services**.

## Schedule the Flow

1. Go to **Flows** in Setup.
2. Open the **Batch Update New Price for Price Protection for Price Protection** flow.
3. Set it up to be triggered based on a schedule (Once, Daily, or Weekly) .
    
    For each PPELI, the flow updates: Price Protection Term, Is Eligible, New Sale Price Per Unit, New Sale Price Type, and Status

## Simulate or Generate a claim

Utilize Price Protection Execution Line Item entries to calculate partner impact and payable amounts based on program terms. Visualize the impact of price changes on partners, products, and inventory quantities. Perform a pre-execution assessment of inventory quantity and potential credit/debit amounts.

1. Switch to the Price Protection Executions tab.
2. Select an Execution Line Item and click **Simulate Payout Amount** or **Generate Claim** button.