---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf6e4bd140ca7a246d8be916e76905e8e62e328afe559e545b92fa527791d626
title: Identify Products for Stock Rotation Incentive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_identify_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_identify_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 573c7248de3e8841f6660cef8adf960cd22a314ced090fac92d919ae523d2a55
description: Use the Stock Rotation Execution (SRE) records to identify which products and invoices are eligible for rotation based on the manufacturer’s program rules. The Stock Rotation Execution record displays Partner Unsold Inventory (PUI) records that the system has automatically stamped as eligible based on validity duration, price type, and account matching.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Identify Products for Stock Rotation Incentive

Use the Stock Rotation Execution (SRE) records to identify which products and invoices are eligible for rotation based on the manufacturer’s program rules. The Stock Rotation Execution record displays Partner Unsold Inventory (PUI) records that the system has automatically stamped as eligible based on validity duration, price type, and account matching.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

Use the Select View option on the Stock Rotation Execution page to view the line items.

- Unsubmitted Line Items: Displays all new eligible invoices that require partner action. These records typically have a status of New or Accepted and Partner Action Pending. Use this view to monitor what inventory is eligible for rotation but hasn't been submitted yet.
- Submitted Line Items: Displays records where the partner has already submitted quantities for return or scrap. These records have statuses such as Quantity Submitted, Return Initiated, Rejected, Completed, Error, Ready for Claim Statuses or Scrap Proof Submitted. Use this view to review and validate partner requests before generating claims.

Use the filter component to narrow down the inventory list by specific fields such as Product, Status, or Invoice Date. This ensures partners can quickly process high-volume inventory requests.

The execution banner provides a real-time summary of the rotation cycle's financial and physical health:

- Unsubmitted View: Total Unsubmitted Line Items, Eligible Line Items, Eligible Quantity, Warnings
- Submitted View: Total Submitted Line Items, Approved Line Items, Rejected Line Items, Pending Review, Calculated Amount, Warnings, Errors