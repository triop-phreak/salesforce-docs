---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1afff8a14162623458add8708666d654ed0677b6e9b34d1be23b47e5e954ac8d
title: Request Office Move IT Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_office_move.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_office_move.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dad2d77d593471ac37412e66d3ff5309446eea8941722e1808be0bbf64ad88de
description: Deploy this template to provide employees with a standardized way of requesting for IT support during an office relocation.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Office Move IT Support

Deploy this template to provide employees with a standardized way of requesting for IT support during an office relocation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Move Date: The scheduled date for the office move.
- Current Location: The current office location before the move.
- New Location: The new office location after the move.
- Items to Move: The details and inventory of the items to be moved.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.