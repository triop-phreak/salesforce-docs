---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b977c69921b3ffcf50fdc2130fa1a7324c9962a7c1322c201109d66d0b6efdd1
title: Report Building Maintenance Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_fclts_building_mntnc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fclts_building_mntnc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b78ec9d003107f267aa6e60c5bf500301c5586c8c509211f24279446f856a082
description: Deploy this template to provide employees with a standardized way to report building maintenance issues.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Building Maintenance Issue

Deploy this template to provide employees with a standardized way to report building maintenance issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Location: The specific area where the maintenance issue is occurring.
- Issue Details: A detailed description of the maintenance problem, such as a broken fixture or electrical fault.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.