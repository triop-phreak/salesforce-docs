---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3636f5a9c7c9b2d2b6edcdacc32108d0c96c99f626b06fbc78d19a7b4372e975
title: Request Printer Supplies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_fclts_printr_sppls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fclts_printr_sppls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d55c1bc9503a85955d35118e826462fafb2a6e370ee52786266b87880abbf782
description: Deploy this template to provide employees with a standardized way to request for necessary printer supplies.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Printer Supplies

Deploy this template to provide employees with a standardized way to request for necessary printer supplies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Delivery Location: The specific office location or department where the printer supplies should be delivered.
- Required Supplies and Quantity: A detailed list of the items needed, including specific quantities, such as paper reams or toner cartridges.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.