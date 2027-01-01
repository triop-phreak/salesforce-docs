---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf7f42752e3e106a2ac13c4821b78a3a800d234971e279f2c452a8789b6ab7ed
title: Request International Roaming Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_tlcm_intl_roam_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_tlcm_intl_roam_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9766217d76169f060a67395ff6bd86811f7ad111402f18488c49d32036164d22
description: Deploy this template to provide employees with a standardized way to request international roaming access.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request International Roaming Plan

Deploy this template to provide employees with a standardized way to request international roaming access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Mobile Number: The mobile number that requires international roaming.
- Roaming Start Date: The date when international roaming starts.
- Roaming End Date: The date when international roaming ends.
- Destination Countries: The names of the countries the employee is visiting.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.