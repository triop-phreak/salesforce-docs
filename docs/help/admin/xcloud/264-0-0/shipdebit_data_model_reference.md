---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0d23473e3f31f7b72d93f644ef5abcc3db137d5aa25b7350824905b0b4e3853
title: Ship and Debit Process Management Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_data_model_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_data_model_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff0ad05f33a63a4281a1b32cd0bf59ce9013d1ad47ea73c4c1fef9eaac2ec3b8
description: Learn about the objects in the Ship and Debit Process Management data model.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Ship and Debit Process Management Data Model

Learn about the objects in the Ship and Debit Process Management data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

![Data Model of Ship and Debit Process Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/shipdebit_data_model.png)

## Objects to Define Manage Ship and Debit Incentives

- Rebate Program—Stores information about the ship and debit rebate program, such as the name, status, description, and type.
- Rebate Program Member—Stores information about the members of a rebate program. Members can be partners, distributors, or dealers who get the ship and debit rebates and the end-customers to whom partners sell products.
- Rebate Partner Special Pricing Term—Stores information about the reference price or discounts that rebate program members receive as ship and debit rebates from the manufacturer when members competitively price a product. Also includes information about the threshold quantity of a product that members must sell to qualify for the ship and debit rebate.
- Rebate Partner Special Pricing Term Benefit— Stores information about the benefit tiers in a special pricing term, such as maximum and minimum quantity values, effective start and end dates, reference price, and discount. Each rebate partner special pricing term benefit record is related to a rebate partner special pricing term record.
- Account Account Relationship—Stores information about the relationship between two business accounts. For example, a distributor account and a ship-to account.
- Party Role Relationship—Stores information about the roles of two accounts or two contacts that are related to each other. For example, the distributor and ship-to partner relationship between two accounts.

## Objects to Manage and Process Claims and Transactions

- Rebate Claim—Stores information about the claim submitted by the partner for a ship and debit rebate program.
- Rebate Member Claim Aggregate—Stores information about the aggregated claim quantity and amount for a rebate member per product.
- Rebate Claim Adjustment—Stores information about the adjustments made to a rebate claim.
- Transaction Journal—Stores information about the transactions to process for a ship and debit rebate program.
- Received Document—Stories CSV files with rebate claims or proofs of sale information submitted by partners.