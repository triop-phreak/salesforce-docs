---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88d373218fe337792f3ea9dcc3e785584ead502974dcb857021995dc4c1a1d58
title: Reinstall Operating System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_it_cloud_reinsall_os.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_it_cloud_reinsall_os.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f942bff1a59ce03c49808b0c6ba1a0aa9dfdc1285034fa129f849c8078f1708
description: Deploy this template to provide employees with a standardized way to request for device operatin system reinstallation.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Reinstall Operating System

Deploy this template to provide employees with a standardized way to request for device operatin system reinstallation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Device Name: The name of the device requiring the operating system reinstallation.
- Operating System: The specific operating system to reinstall on the device.
- Reason for Reinstallation: The justification or circumstance requiring the operating system to be reinstalled.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.