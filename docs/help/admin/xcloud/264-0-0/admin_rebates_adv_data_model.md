---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e53e2bf0425339875bc0d9002823c8db07f0b01f2ec5de0d24d8ae24199e6325
title: Rebate and Accrual Management Advanced Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fd512188dc99317a58af1b0ac014b761bce55f9c752a4aec85cf486e8263ee6
description: Learn about the objects in the Rebate and Accrual Management Advanced data model.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Rebate and Accrual Management Advanced Data Model

Learn about the objects in the Rebate and Accrual Management Advanced data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

The advanced architecture introduces a specialized data model to bridge Salesforce Core with Data 360:

- Core Entities: Objects like Rebate Program Accrual Period and Accrual Source store the final calculated results for financial reporting.
- Data Lake Objects (DLOs): Ingested metadata (Rule Meta, Input Meta) and transaction data reside in Data 360 for high-speed processing.
- Execution Type: A new field on the Rebate Program determines if the program uses "Classic" logic or the "Advanced" Data 360 engine. After you set the Execution Type, you can't change it.

## Define an Incentive Structure

Use these objects to design the framework:

- Rebate Program: Name, description, payout frequency, and validity of a rebate program. It's a top-level object that shares a primary-detail relationship with the Rebate Program Payout Period, Rebate Program Member, and Rebate Program Type objects.
- Rebate Program Payout Period: Information about dates and periods that payouts are calculated for. The duration of a payout period depends on the payout frequency and validity of a program. For a monthly program valid for a year, this object holds 12 payout period records. For a custom frequency, the number of records is user-defined.
- Rebate Program Member: Information about the accounts that are enrolled in a rebate program as members. The transactions of active member records are eligible for payout calculations. Account is a lookup object in Rebate Program Member.
- Program Rebate Type: Information about the type of incentives offered through a rebate program. A rebate type record includes information about which payout type is offered, how transactions are aggregated, and how payouts are calculated.

## Add Granularity to Incentives

Use these objects to define the granular details and rules:

- Program Rebate Type Benefit: Rebate attainment threshold information for a member. Decide maximum and minimum values for a range, and then define the benefit value for each range.
- Program Rebate Type Aggregation: Defines custom aggregation dimensions (anchors) beyond the default Member and Product grouping. Maps Transaction Journal fields to custom anchors (Anchor1, Anchor2, Anchor3) to enable multi-dimensional accrual tracking by Region, Territory, Channel, or other business criteria.
- Program Rebate Type Benefit Mapping: Field mappings between the Transaction Journal and Program Rebate Type Benefit objects. If the benefits vary by criteria, such as Product, Category, or Region, use these mappings to enable multi-dimensional accrual tracking in Data 360.
- Program Rebate Type Filter: Rules that determine eligible member transactions for rebate payouts. The object is also used in predefined data processing engine definitions that process the transaction journal records.
- Program Rebate Type Product: Association of product records with a program rebate type record. Based on the products excluded from or included in a rebate type, only transaction records for eligible products are considered for payout processing.
- Program Rebate Type Reference: Association of eligible rebate types with a target record for standard or custom objects. The Program Rebate Type Reference is a junction object that connects an integrable Program Rebate Type record with another object's record. Examples of target objects: Contract, Opportunity, Quote, Order, and Sales Agreement.
- Unit of Measure Conversion: Information on the unit of measure used in transactions, the unit of measure to use for payouts, and the conversion factor. The Unit of Measure Conversion is a junction object between Unit of Measure and Program Rebate Type.

## Manage Transactions and Calculations

Use these objects to manage transactions, aggregation logic, and other processes that help you to calculate payouts:

- Transaction Journal: Transaction records of rebate program members that are used for processing payouts at the end of each period. You can add transaction records to the Transaction Journal from external systems, from existing objects, or from claims submitted by partners.
- Received Document: CSV files that contain claims submitted by partners through the Experience Cloud site. These claims are validated and then converted into Transaction Journal records for payout processing.

## Track Accruals

Use these objects to track financial liabilities recognized for rebate programs before actual payout occurs:

- Rebate Program Accrual Period: Time periods for which accruals are calculated based on the accrual frequency defined in the program. For a monthly accrual frequency in a yearly program, this object holds 12 accrual period records.
- Rebate Program Member Accrual: Aggregated accrual amount calculated for a member for a specific accrual period across all rebate types.
- Program Rebate Type Accrual: Accrual amount calculated for a member for a specific accrual period, with separate rows for each rebate type. The values of all rows aggregate to a single row in the Rebate Program Member Accrual object.
- Program Rebate Type Accrual Source: Accrual amount calculated based on transaction data processed through the Data 360 engine. These records are synced back from Data 360 to Salesforce Core during the Post-processing (Source Generation) DPE run.
- Rebate Program Member Accrual Adjustment: Manual adjustments made to member accrual records by finance teams to account for mid-period changes or corrections.

## Track Payouts

Use these objects to track the final payout amounts calculated for rebate program members. The Source Generation DPE writes to these objects for rebate types whose Calculation Basis includes Payout.

- Rebate Program Payout Period: Time periods for which payouts are calculated based on the (payout) Frequency defined in the program. For a monthly frequency in a yearly program, this object holds 12 payout period records.
- Rebate Program Member Payout: Aggregated payout amount calculated for a member for a specific payout period across all rebate types. The status is set to System Calculated after the Status Update DPE closes the payout period.
- Program Rebate Type Payout: Payout amount calculated for a member for a specific payout period, with separate rows for each rebate type. The values of all rows aggregate to a single row in the Rebate Program Member Payout object.
- Program Rebate Type Payout Source: Payout amount calculated based on transaction data processed through the Data 360 engine, including automated adjustments. You can also enter manual adjustments. These records are synced back from Data 360 to Salesforce Core during the Post-processing (Source Generation) DPE run.