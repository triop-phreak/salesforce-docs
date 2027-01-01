---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b2f7e49c678df071075485315c6403af9c27806112d4a1893f976a55fc45492
title: Request Peripheral Device
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_peripheral.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_peripheral.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75837e6bd2f1a8ce9df42f6018a81a9e6df41470678bdaaf2b61950aadd15cc3
description: Deploy this template to provide employees with a standardized way to request for peripheral devices, such as keyboards, mice, adapters, or headsets.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Peripheral Device

Deploy this template to provide employees with a standardized way to request for peripheral devices, such as keyboards, mice, adapters, or headsets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Hardware Type: The type of peripheral device needed, such as keyboard or mouse.
- Business Justification: A brief business justification for the request.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.