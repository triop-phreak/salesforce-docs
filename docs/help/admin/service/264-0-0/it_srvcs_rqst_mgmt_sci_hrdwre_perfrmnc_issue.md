---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e79d21103c8809c2779fd2650adf2715a84d467801c30012fecd480d4752d70
title: Report System Performance Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_perfrmnc_issue.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_perfrmnc_issue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1ecfd02088e511412eddb8c17944ebc7623f206acc1028ae41a5b186a051c79
description: Deploy this template to provide employees with a standardized way to report system performance issues on an assigned device.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report System Performance Issue

Deploy this template to provide employees with a standardized way to report system performance issues on an assigned device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Assigned Device: The device experiencing performance issues.
- Performance Issue Details: The detailed description of the performance issue.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.