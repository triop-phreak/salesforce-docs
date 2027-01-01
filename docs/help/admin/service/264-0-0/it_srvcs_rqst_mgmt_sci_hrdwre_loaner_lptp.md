---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3828b4d5e2c042e9ad891ad8d834e4f5286baa7885aeb7a617adf9e58792a5b3
title: Request a Loaner Laptop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_loaner_lptp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_loaner_lptp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d137af69a404fb195b65887d193cf57df32d61e780cdd7e87baf370d41b520d
description: Deploy this template to manage temporary laptop requests for various scenarios, such as for employees who are traveling or awaiting repairs.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request a Loaner Laptop

Deploy this template to manage temporary laptop requests for various scenarios, such as for employees who are traveling or awaiting repairs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Loaner Laptop Model: The preferred laptop model, such as MacBook or Windows.
- Required By Date: The date the employee needs the device to be available.
- Duration (Days): The total number of days the loaner laptop is needed.
- Business Justification: A brief business justification for the request.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.