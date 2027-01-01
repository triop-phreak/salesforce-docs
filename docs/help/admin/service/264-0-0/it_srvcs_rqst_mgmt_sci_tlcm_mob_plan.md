---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 929c1600cea36c8a79f849580f3291792fc61cb4138c3104f19556fcd8179dfb
title: Request Mobile Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_tlcm_mob_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_tlcm_mob_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e74cdbd910e22632a0270ec36152cabcf39cf105820cecef0cf3c3b2185f4299
description: Deploy this template to provide employees with a standardized way to request a mobile plan change.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Mobile Plan

Deploy this template to provide employees with a standardized way to request a mobile plan change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Mobile Number: The mobile number for the requested plan change.
- New Plan Name: The name of the new phone plan requested by the employee.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.