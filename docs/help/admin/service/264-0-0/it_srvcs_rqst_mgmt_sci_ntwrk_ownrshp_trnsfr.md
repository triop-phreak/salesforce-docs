---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a957a66ee8f32381ed5b50794bd72e3e8f0fc3e9a51aaa3dacd1e0d7e23b8efa
title: Request Ownership Transfer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_ownrshp_trnsfr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_ownrshp_trnsfr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0ee6e51c8f09bd2e9b2469b3e827c52508c05eb1cbc5f1a1194923fb653b6bd
description: Deploy this template to provide employees with a standardized way to request an ownership transfer for folders and digital resources.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Ownership Transfer

Deploy this template to provide employees with a standardized way to request an ownership transfer for folders and digital resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- New Owner Email Address: The email address of the user who will receive ownership of the folders.
- Folder List: The list of folders identified for the ownership transfer.
- Subject: The subject of the ownership transfer request.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.