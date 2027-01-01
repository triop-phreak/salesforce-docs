---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 759c12c834e994ffa8a4daa2fbc32e0fc7123896b8066e7d2c8fa99549f9c3a1
title: Request VPN Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_vpn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_vpn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c3d67e2aabdba58a068f03f1e8bb67b06b83a8f514bb7d6c9cdd68e20a063e2
description: Deploy this template to provide employees with a standardized way to request access to corportate VPN.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request VPN Access

Deploy this template to provide employees with a standardized way to request access to corportate VPN.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Assigned Device: The company-assigned hardware, such as a laptop or phone, for which the employee is requesting VPN access.
- Business Justification: A brief explanation of why VPN access is necessary for the employee’s role, such as remote work requirements or access to secure internal resources.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.