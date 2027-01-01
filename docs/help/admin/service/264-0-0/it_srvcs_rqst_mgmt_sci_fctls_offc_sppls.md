---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dd8e083d4804fee4912f01dcec1a84a4bcf7f0c7b2827afbdb3835689981ad2
title: Request Office Supplies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_fctls_offc_sppls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fctls_offc_sppls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2e113f4aff4bb50059ab3a7203b386ee423c6bf7a1275cfff716bea3a9a2f6b
description: Deploy this template to provide employees with a standardized way to request for common office supplies.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Office Supplies

Deploy this template to provide employees with a standardized way to request for common office supplies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Delivery Location: The specific office location or department where the office supplies should be delivered.
- Required Supplies and Quantity: A detailed list of the requested office items, including specific quantities (e.g., 10 notebooks, 20 blue pens).

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.