---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0e0a5c276182e7918f2e5cc465eec30f7118733b109137fce43aa4616fa137
title: Request Guest Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_guest_accss.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_guest_accss.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2276e0ad1410bd290c79aa0fdbf069512d218fc9105c6727f422d16928a39e60
description: Deploy this template to provide employees with a standardized way to request guest access.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Guest Access

Deploy this template to provide employees with a standardized way to request guest access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Office Location: The office location for the guest visit.
- Access Start Date and Time: The date and time when guest access begins.
- Access End Date and Time: The date and time when guest access expires.
- Guest Names: The full names of all guests requiring access.
- Guest Count: The total number of guests requiring access.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.