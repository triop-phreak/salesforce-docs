---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 636cd7186b6efa8ba910d959b2a6d400f983cfebc9bddc3d50eae2749a70f06d
title: Request Supplier Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_splr_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_splr_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e84688631bbb5e9fb1bd5961ee0a377f6ba9ef0a0ba36f6274e42badaf94142
description: Deploy this template to provide employees with a standardized way to request the onboarding of a new supplier.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Supplier Account

Deploy this template to provide employees with a standardized way to request the onboarding of a new supplier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Purchase Order Delivery Method: The method used to deliver the purchase order.
- Purchase Order Change Delivery Method: The method used to deliver updates or changes to the purchase order.
- Match Level: The level of matching required between the purchase order and related documents.
- Supplier Name: The name of the supplier.
- Primary Contact First Name: The first name of the primary contact associated with the supplier account.
- Primary Contact Last Name: The last name of the primary contact associated with the supplier account.
- Primary Email: The email address of the primary contact associated with the supplier account.
- Taxation ID: The identifier used for the supplier's taxation purposes.
- Street Address: The street address of the supplier.
- City: The city of the supplier's address.
- State: The state or province of the supplier's address.
- Country: The country of the supplier's address.
- Postal Code: The postal code of the supplier's address.
- Business Justification: The reason provided for creating the supplier account.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.