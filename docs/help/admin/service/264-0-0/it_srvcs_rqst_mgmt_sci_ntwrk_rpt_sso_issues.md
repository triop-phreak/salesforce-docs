---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c28885bc456ed2ef9335bf9b282e9868b58ff685c349b8f10fbbb976f0d8b54c
title: Report SSO Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_rpt_sso_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_rpt_sso_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21947de96bd54fe31124dcaa096bf6a0d9468204cb7c32c97629c217c85e0f35
description: Deploy this template to provide employees with a standardized way to report Single Sign-On (SSO) issues.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report SSO Issues

Deploy this template to provide employees with a standardized way to report Single Sign-On (SSO) issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates an incident record that captures essential user details for accurate and auditable fulfillment. Review what's included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Subject: A brief summary of the reported SSO issue.
- Issue Description: A detailed description of the reported SSO issue.
- Impact: The level of impact the issue has.
- Urgency: The urgency level for resolving the issue.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.