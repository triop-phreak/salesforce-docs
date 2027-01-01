---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e524cb313c0de0d58b47eb2770adb75c59b8c0430fb540b1c5113864bcebfa95
title: Request Microsoft 365 App Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_ms365_app_supprt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_ms365_app_supprt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a89506195f788e36bbe99466c43ef21c6c9f86e78a2956b38f332a86d45799e
description: Deploy this template to provide employees with a standardized way to report issues with Microsoft 365 applications.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Microsoft 365 App Support

Deploy this template to provide employees with a standardized way to report issues with Microsoft 365 applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Application Name: The name of the Microsoft 365 application related to the issue.
- Issue Description: A detailed description of the Microsoft 365 application issue or request.
- Impact: The level of business impact caused by the issue.
- Urgency: The level of urgency for resolving the reported issue.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.