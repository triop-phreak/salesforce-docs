---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5fe9d17e24a4ddc406cad95588480dcc494d9c1d5df47e5f9d79174136845e9
title: Request New ID Badge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_fclts_id_badge.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fclts_id_badge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01c670096678e49bdce66620ed210f59858137d83e5d24ffffd5ac2cb6214a11
description: Deploy this template to provide employees with a standardized way to request a new ID badge.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request New ID Badge

Deploy this template to provide employees with a standardized way to request a new ID badge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Business Justification: The business justification for the new or replacement badge.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.