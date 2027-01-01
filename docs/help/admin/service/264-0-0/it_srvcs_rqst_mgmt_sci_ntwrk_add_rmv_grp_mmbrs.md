---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 299fa87ec98961ebc7625e2f0ed79362c7f588e6551ddb6b60d730eb3a62c23a
title: Request Add or Remove Group Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_add_rmv_grp_mmbrs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_add_rmv_grp_mmbrs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d390699552575bd8252561feebffa3da0e62b1425360ef31c24504e38a9f88f4
description: Deploy this template to provide employees with a standardized way to request adding or removing members from Active Directory (AD) groups.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Add or Remove Group Members

Deploy this template to provide employees with a standardized way to request adding or removing members from Active Directory (AD) groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Group Name: The name of the Active Directory group where the membership change occurs.
- Membership Action: The requested action to either add or remove members from the specified group.
- Member Email Addresses: The email addresses of the members affected by the membership change.
- Business Justification: A brief business justification for the membership change.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.