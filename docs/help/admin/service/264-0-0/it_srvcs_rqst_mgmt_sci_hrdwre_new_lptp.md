---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89269bd8c5e92c2e4f3a7ef8a83b32d6457b0c6ec84712c994177c3f444eb1b9
title: Request New Laptop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_new_lptp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_new_lptp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bef8a21f4e3544e92eada5f8efae44755258e489c7c922caf104147afb37b73
description: Deploy this template to provide employees with a standardized way to request a new laptop.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request New Laptop

Deploy this template to provide employees with a standardized way to request a new laptop.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Operating System: The preferred operating system, such as macOS or Windows.
- Disk Size: The required disk storage size.
- RAM: The required memory.
- Shipping Address: The shipping address for delivering the laptop.
- Business Justification: A brief business justification for the request.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.