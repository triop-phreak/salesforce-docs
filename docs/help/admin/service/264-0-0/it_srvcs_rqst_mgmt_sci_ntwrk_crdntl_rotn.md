---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 237038236f2f9931f4c7f439c0e622d295af55342251167f6afc7c00285c7d12
title: Request Credential Rotation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_crdntl_rotn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_crdntl_rotn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a19f433453dcdbf31106103e736bbe55ee543d8b00ef60332decd278e6c265
description: Deploy this template to provide employees with a standardized way to request the rotation of credentials for a secret.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Credential Rotation

Deploy this template to provide employees with a standardized way to request the rotation of credentials for a secret.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Secret Name: The name or identifier of the secret requiring credential rotation.
- Schedule: The requested rotation schedule or window for credential rotation.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.