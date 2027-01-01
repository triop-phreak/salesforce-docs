---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb045483e7b8a806594edbfb686b3bb0f8033ae4bfd6af2c2b623b907c23944
title: Request Admin or USB Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_admin_usb_accss.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_admin_usb_accss.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb2625670e38ba0f971749569e0825db5fb80422b369b2931f0a863d40213718
description: Deploy this template to provide employees with a standardized way to request temporary admin or USB access.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Admin or USB Access

Deploy this template to provide employees with a standardized way to request temporary admin or USB access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Asset Name: The name or identifier of the asset that requires access.
- Access Type: The type of access requested, such as Admin or USB access.
- Access Expiration Date and Time: The date and time when access expires.
- Business Justification: The business justification for the access request.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.