---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a48bd9d700ae832cb3b4c5b1001a81abede824e9009847d3e4a027f27fbfc1
title: Report Phishing Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_sec_rpt_phsh_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_sec_rpt_phsh_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6e4c79c92f1778bb564f2fd43e8a3d38b76118e97d3854d2233d639eabcf35
description: Deploy this template to provide employees with a standardized way to report suspicious or phishing emails.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Phishing Email

Deploy this template to provide employees with a standardized way to report suspicious or phishing emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Sender Email Address: The email address of the sender who sent the suspicious email.
- Link Clicked: Confirmation of whether the user clicked links or attachments in the suspicious email.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.