---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b1145e537f842f112cfa6404faf8e273cee11e471de020f37f22145eba0f367
title: Request Cloud Storage Bucket Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_cloud_bckt_crtn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_cloud_bckt_crtn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 367d0ce7506ff933ba9dad6dfa33555f74e56460eab5e4234c9314db748eb911
description: Deploy this template to provide employees with a standardized way to request the creation of a cloud storage bucket.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Cloud Storage Bucket Creation

Deploy this template to provide employees with a standardized way to request the creation of a cloud storage bucket.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Bucket Name: The unique name for the new cloud storage bucket.
- Business Justification: The business justification for the request to create a cloud storage bucket.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.