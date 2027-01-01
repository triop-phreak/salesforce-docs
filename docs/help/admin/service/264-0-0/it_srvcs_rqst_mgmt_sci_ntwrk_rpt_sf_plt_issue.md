---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1250a7ce292980a788451f1e5e5c0336e7977c45408bcc52f255471a66e78dec
title: Report Salesforce Platform Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_rpt_sf_plt_issue.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_rpt_sf_plt_issue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77219bc982985682c2da94bba88063c5a49a73e3fe74f21f459e39ec97d83cb2
description: Deploy this template to provide employees with a standardized way to report Salesforce platform issues.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Salesforce Platform Issue

Deploy this template to provide employees with a standardized way to report Salesforce platform issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates an incident record that captures essential user details for accurate and auditable fulfillment. Review what's included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Issue Description: A detailed description of the reported issue.
- Impact: The level of business impact caused by the issue.
- Urgency: The level of urgency for resolving the reported issue.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.