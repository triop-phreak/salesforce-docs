---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0c502ee6332b65fbda2df9114fc80aa2157e4d0746def25f5b84f5dd7bff5c1
title: Request Cleaning Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_fclts_cleaning_spprt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fclts_cleaning_spprt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db3422e1b862e1deea75bec988e4637491fc58f436bc29ac573fb43bd43386ae
description: Deploy this template to provide employees with a standardized way to request for cleaning support.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Cleaning Support

Deploy this template to provide employees with a standardized way to request for cleaning support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Service Location: The specific location where cleaning support is required, including details such as the building, floor, room, or specific office area.
- Support Details: A detailed description of the cleaning tasks needed, highlighting specific areas of focus or any special requirements for the request.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.