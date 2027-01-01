---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db1ad954d8b4571256b76c6beb82c34795d4c073b4fa794cc5f57b28f56ebe5c
title: Distributor Purchase Order Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccbf06f4738e5db4b3ad2d19ad1e80e1fb04cba9753e6389afc7d3ede33a7376
description: The end-to-end purchase order operational lifecycle is managed across different roles spanning both the supplier and the distributor. The workflow begins with administrative feature configuration and license provisioning, progresses through order creation and supplier validation, and concludes with warehouse inspections and automated inventory synchronization.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Distributor Purchase Order Management Workflow

The end-to-end purchase order operational lifecycle is managed across different roles spanning both the supplier and the distributor. The workflow begins with administrative feature configuration and license provisioning, progresses through order creation and supplier validation, and concludes with warehouse inspections and automated inventory synchronization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_note.png)

Note External partners can access Purchase Order (PO) and Goods Received Note (GRN) records using Experience Cloud sites to collaborate on fulfillment.

## Salesforce Admin Workflow

- Enable Purchase Order Management: Navigate to Setup and toggle on Purchase Order Management under Feature Settings.
- Provision User Licenses: Configure and assign regular core application licenses to internal users, and Experience Cloud licenses to external partner users.
- Set Up Digital Foundations: Map Account Relationships and Sales Territories hierarchies across the supplier and distributor profiles.
- Assign Permissions: For the permission sets and the access that each provides, see [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&release=264.0.0&type=5 "Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.").

## Distributor Procurement Lead Workflow

- Access the Partner Portal: Log in to the branded Experience Cloud site to check inventory demand and manage restocking flows.
- Initiate Purchase Orders: Create a new Standard Purchase Order record. Use Account Relationship filters to quickly select the specific supplier account.
- Add Line Items: Input requested product quantities. Unit pricing automatically references and populates from active selected standard price books.
- Submit for Review: Transition the order status from Draft to Submitted to pass visibility downstream to the supplier.

## Sales Manager Workflow

- Review Inbound Demand: Access the incoming submitted purchase order from the distributor.
- Perform Validation Audits: Evaluate line item requested quantities against total order valuation limits and stock availability.
- Approve and Pass to ERP: Change the order status to Approved. This action triggers background integrations to downstream ERP architectures for formal Sales Order and Invoice generation.

## Warehouse Lead Workflow

- Document Arrival: Upon physical shipment arrival, generate a new Goods Received Note (GRN) linked directly to the approved parent Purchase Order.
- Log Line Items: Record the physically received count for each item:
    - For Batched Products: Associate line items with a valid Production Batch record.
    - For Serialized Products: Keep received quantity at 0 and link individual Serialized Product records to increment the count automatically.
- Execute Inspections: Run built-in inspection workflows to record discrepancies between invoiced amounts and actual received counts, and to record unusable stock (such as damaged, expired, lost, or another configured type). Record Unusable Quantity on Goods Received Note Item or Goods Received Note Item Production Batch for non-serialized products. For serialized products, mark Is Unusable and select Unusable Type on Goods Received Note Item Serialized Product.
- Trigger Warehouse Sync: Move the GRN out of Draft status to Received. Click the Update Inventory button to automatically increase quantity-on-hand and quantity-unusable values at the target warehouse location.