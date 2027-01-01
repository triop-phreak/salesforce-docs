---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc2a45a70c03e281faa732a6daa093b86ac07682a47d31a2e2238e234e8bce7f
title: Enroll User in Security Training
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_sec_enrl_sec_trnng.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_sec_enrl_sec_trnng.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 894f89a83aa0952905829438e67ed2da16f5124523614390c0e33d14787ca55c
description: Deploy this template to provide employees with a standardized way to request enrollment in a security training program.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Enroll User in Security Training

Deploy this template to provide employees with a standardized way to request enrollment in a security training program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Training Channel Name: The name of the specific security training channel for the enrollment request.
- Trainee Email Address: The email address of the individual attending the security training.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.