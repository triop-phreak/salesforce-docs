---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ce1ba838657dd1b0838e7ba66a668146041aa520233dee9e6bcdf3a686ed283
title: Distributor Purchase Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67dc8cb0714f566bfd4b0f8d2ffb70be9e6a1dfb63792da03f0efecf020f4095
description: Create purchase orders and record goods received notes in a single place. Track orders from placement to receipt, and sync received quantities to inventory.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Distributor Purchase Order Management

Create purchase orders and record goods received notes in a single place. Track orders from placement to receipt, and sync received quantities to inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

Distributor Purchase Order Management gives you a single place to create Purchase Orders (PO) and record Goods Received Notes (GRN). By managing the end-to-end workflow from order placement to receipt within a single system, distributors can accurately fulfill downstream customer demand while maintaining a single source of truth with the supplier. This integrated process supports standard, serialized, and batch products and syncs inventory based on received quantities, ensuring greater accuracy and operational control.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_note.png)

Note External partners can access Purchase Order (PO) and Goods Received Note (GRN) records using Experience Cloud sites to collaborate on fulfillment.

## Distributor Purchase Order Management Key Features

Distributor Purchase Order Management helps you streamline your operations with these capabilities:

- Purchase Order (PO) Management: Manage detailed purchase orders, including buyer and supplier account information, requested delivery dates, and status management.
- Goods Received Note (GRN) Management: Document the receipt of goods against specific purchase orders to verify that what was shipped matches what arrived.
- One-Click Inventory Sync: Synchronize received quantities from a GRN to the matching Product Item at the receiving warehouse with a single action.
- Discrepancy Identification: Manually record and flag shortages or excess quantities during the warehouse inspection to identify shipping errors immediately.
- Unusable Quantity Tracking: Record and categorize unusable stock by type (Damaged, Expired, Lost, or another configured value) at the line, batch, or serialized unit level during goods receipt.