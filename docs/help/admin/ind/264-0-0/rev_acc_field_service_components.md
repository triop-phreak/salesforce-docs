---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56393f6664bf243b92b5092f2e223cf70e73cff49b177ccffc4c7c96394599b9
title: Field Service Work Order Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_field_service_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_field_service_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bbf9d11be876e9874f7f13146e19b88131aaef6bc2690b0e36df91526896641
description: Review the flow, permission set, fields, and fulfillment steps installed with the Field Service work order bundle.
products:
  - Revenue Cloud
release: "264"
---
# Field Service Work Order Components

Review the flow, permission set, fields, and fulfillment steps installed with the Field Service work order bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Installed Components

  
| Component | Name | Purpose |
| --- | --- | --- |
| Flow | Create Work Order from Fulfillment Order Line Item | Creates the work order and work order line item and sets Field Service Status to In Progress |
| Permission set | Connect Fulfillment to Field Service | Grants read and edit access to Field Service Status and Fulfillment Order Line Item |
| Fulfillment order line item field | Field Service Status | Stores Pending, In Progress, Completed, or Canceled. Pending is the default |
| Work order field | Fulfillment Order Line Item | Stores the fulfillment order line item that the work order was created from |
| Fulfillment workspace | Create Field Service Work Orders | Contains the Work Order Fulfillment step group |
| Fulfillment steps | Create Work Order and Wait for Work Order Completion | Creates the work order and then pauses until the work order is completed or canceled |

Create Work Order uses a work type name of Installation and a priority of High unless you change the step. The flow returns a failure to the fulfillment step when it can't create the work order.