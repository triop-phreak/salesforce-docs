---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ed00a21d6196184f393bbe1bc0e2692412c668ccf36e7d9e4475a71642c6439
title: Request Firewall Rule Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_it_cloud_firewall.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_it_cloud_firewall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2ce79288da4752128b6e1dba0a9c8ca6768ca1043a4f5d0f0f970fa2ed1f233
description: Deploy this template to provide employees with a standardized way to request firewall rule changes.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Firewall Rule Change

Deploy this template to provide employees with a standardized way to request firewall rule changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Change Details: Technical details of the modifications required for the firewall configuration.
- Business Justification: A brief explanation for the proposed change.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.