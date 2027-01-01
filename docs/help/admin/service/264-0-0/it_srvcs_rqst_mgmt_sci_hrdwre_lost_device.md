---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4392c681a80957aec93273fa5faa26015837014cccfcbd50f96d1fb27f6343e
title: Report a Lost Device
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_lost_device.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_lost_device.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d796158e05fa8e97f01a7cb73cea2fc66edd87c826c4be9a743430319cb26af
description: Deploy this template to provide employees with a standardized way to report a lost company device.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report a Lost Device

Deploy this template to provide employees with a standardized way to report a lost company device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Lost Device: The specific company device being reported as lost.
- Remote Wipe: Remote wipe preference of the employee.
- Loss Details: The details about where and when the device was lost, including location, circumstances, and any helpful information to assist with recovery.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.