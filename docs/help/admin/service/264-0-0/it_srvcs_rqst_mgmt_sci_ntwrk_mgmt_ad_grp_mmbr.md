---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd1dcc83d7bd47c31549f1bf219ae6ac21f0f9835cd17e0ebf825c6bee90223e
title: Manage Active Directory Group Membership
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_mgmt_ad_grp_mmbr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_mgmt_ad_grp_mmbr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6624238b9b25d335f07662f0bd7bbd2ddc70843f1d9d712d5a20db3392723f6c
description: Deploy this template to provide employees with a standardized way to request changes to Active Directory group memberships.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Manage Active Directory Group Membership

Deploy this template to provide employees with a standardized way to request changes to Active Directory group memberships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Group Name: The name of the Active Directory group for the membership change.
- Membership Action: The requested action, either adding or removing a user from the specified group.
- Business Justification: The business reason for changing group membership.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.