---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10588abad09c65acc9d842626f8b8e09dee0966d04414f0eccde234f9a1c8c6b
title: Report Network Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_ntwrk_issue.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_ntwrk_issue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 452a2ec158e531ecdffcca335c251ea5550939ba887144ccb9f55d54dd43e404
description: Deploy this template to provide employees with a standardized way to report network connectivity or performance issues.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Network Issue

Deploy this template to provide employees with a standardized way to report network connectivity or performance issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates an incident record that captures essential issue details and urgency and impact values for efficient troubleshooting. Review what's included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Issue Details: A detailed description of the network problem, such as symptoms, specific locations or systems affected, or any error messages received.
- Urgency: The employee's assessment of how quickly a resolution is required.
- Impact: The extent to which the issue hinders the employee's ability to work.

## Incident Resolution

This service process routes the incident to the IT support queue for manual troubleshooting and resolution.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.