---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8953f43d758a1978ec8b79fe59ce8ff36cc3ad63624d7076bb1f6cd015660d34
title: Request Projector or Display Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_prjctr_spprt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_prjctr_spprt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28c48a3f504821c6e63d7960da56a8a088722f9032c2a9da30d2679800706caf
description: Deploy this template to provide employees with a standardized way of requesting for projector or display setup or technical support.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Projector or Display Support

Deploy this template to provide employees with a standardized way of requesting for projector or display setup or technical support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Event Date and Time: The scheduled date and time for the event.
- Event Location: The specific location where the projector or display setup is required.
- Support Details: A detailed description of the technical support required for the event.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.