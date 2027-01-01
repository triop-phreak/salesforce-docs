---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04cf1d4be1eca4148aeb12e1d7cfb0d0fc496c3e848047a845e683ec6aaffd6e
title: Request Remote Device Wipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_rmt_dvce_wipe.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_rmt_dvce_wipe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4aa99fdef60773cf7f4a1e4f7934fd8cf32d40ceb19e3e1296f4a7e0e7907f
description: Deploy this template to provide employees with a standardized way to request a remote wipe of a lost or stolen device.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Remote Device Wipe

Deploy this template to provide employees with a standardized way to request a remote wipe of a lost or stolen device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Target Device: The identifier of the device that requires a remote wipe.
- Business Justification: A brief business justification for initiating the remote wipe.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.