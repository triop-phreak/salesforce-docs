---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c820e460f1ad0f053b20bd11fd59351763c1866b0ce4c0704d1c1f8f0aec5193
title: Request Minor Furniture Move
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_fclts_furntre_move.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fclts_furntre_move.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5803e9e8460697ccdc40a028da94094ed4644ff8eece2a4d1c4531f91bea31fe
description: Deploy this template to provide employees with a standardized way to request for minor furniture moves.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Minor Furniture Move

Deploy this template to provide employees with a standardized way to request for minor furniture moves.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Current Location: The details of the location where the furniture move is needed.
- Item Details: The details of the items to be moved.
- Move Date: The date the furniture move is to be completed.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.