---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af08c74527bcbf49adbb3cd540e888be5f28090597a9762c1046e31c7e31e611
title: Resolve Stock Rotation Warnings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_resolve_warnings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_resolve_warnings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dd1d28af6a3b2ee7e5636a1ee0f9c9f26db24807b18ea6ea570883bf18fa8ed
description: Stock Rotation warnings are automated flags that identify discrepancies in inventory data or ongoing processes that could impact the accuracy of a claim. These warnings must be reviewed and, in some cases, resolved before a final rebate claim can be generated.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Resolve Stock Rotation Warnings

Stock Rotation warnings are automated flags that identify discrepancies in inventory data or ongoing processes that could impact the accuracy of a claim. These warnings must be reviewed and, in some cases, resolved before a final rebate claim can be generated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

## Types of Stock Rotation Warnings

The system monitors two primary issues that affect execution line items:

  
| Warning Type | Trigger | Business Impact |
| --- | --- | --- |
| Price Change | A child bucket or transaction price for the inventory record differs from the original PUI record. | Prevents overpayment or underpayment due to market price shifts. |
| Reconciliation Warning | An active Partner Inventory Information Reconciliation (PIIR) record exists for the specific inventory item. | Ensures quantities are not rotated while undergoing a physical audit. |

## View and Filter Warnings

To view and filter warnings:

- Navigate to the Stock Rotation Execution record.
- Check the Warnings count in the header for a high-level summary.
- In the Submitted Line Items tab, look for the warning icon next to individual products.
- Click the Filter icon and set Has Warnings to True.

## Resolve Reconciliation Warnings

These warnings are system-driven and clear automatically once the underlying process is finalized.

- Identify the inventory record linked to the line item.
- Complete the open PIIR (Partner Inventory Information Reconciliation) record for that product.
- Set the PIIR status to Completed.

## Resolve Price Change Warnings

Price change warnings require manual review by an OEM user or Claim Analyst.

- From the Stock Rotation Execution record, navigate to the Related tab.
- Select the Stock Rotation Execution Line Item you want to inspect.
- Verify if the price change is valid (for example, a scheduled price drop or manual adjustment).
- If the discrepancy is acceptable, resolve the warning by manually deselecting the Has Warnings checkbox.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note By default, the Generate Claim action will only process line items that are free of warnings. If you attempt to generate claims while warnings are present, the system will process the valid records and leave the flagged records in the Submitted state for further review.