---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f117eeb6150c5e153d21e2b54ce75a60be6df2cdebe078fa36ae8c51ccf0e8f9
title: Request Policy Exception
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_sec_plcy_excptn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_sec_plcy_excptn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 309f8f5a3a404c73cfc4c03e8be9308387e4fd216e2bf0eec7d4c585d588c8d1
description: Deploy this template to provide employees with a standardized way to request a policy exception.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Policy Exception

Deploy this template to provide employees with a standardized way to request a policy exception.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Policy Exception: The details of the requested policy exception.
- Business Justification: The business justification for requesting the exception.
- Additional Information: Any additional information relevant to the request (optional).

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.