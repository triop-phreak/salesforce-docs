---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c53baa63a99e8631a2b1cef0d9a3d6770e554df44be89c63a8b41853a31dd0
title: Request Credential Deletion from Password Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_crdntl_dltn_pwd_mgr.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_crdntl_dltn_pwd_mgr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4345b93127d064508f594cdcd636114708a83bf2afa9cfa711785305585adf15
description: Deploy this template to provide employees with a standardized way to request the deletion of credentials or secrets from a password manager.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Credential Deletion from Password Manager

Deploy this template to provide employees with a standardized way to request the deletion of credentials or secrets from a password manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Vault or Folder Name: The name of the vault or folder that contains the credential.
- Secret or Password Name: The name or identifier of the secret or password selected for deletion.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.