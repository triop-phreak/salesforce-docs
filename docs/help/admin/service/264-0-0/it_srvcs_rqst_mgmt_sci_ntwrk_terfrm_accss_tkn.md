---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3092b6a94e427b3b011b333f614d36ca49fd2da770b4555f3893f054a998f80d
title: Request Terraform Access Token
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_terfrm_accss_tkn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_terfrm_accss_tkn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a490909586beb46a2af887bf442d7519d8e568c08179b5bcd724c3bd67a6f40
description: Deploy this template to provide employees with a standardized way to request a new Terraform access token.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Terraform Access Token

Deploy this template to provide employees with a standardized way to request a new Terraform access token.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Reported By: The name of the individual requesting the token.
- Subject: A clear subject for the request.
- Token Name: The specific name or identifier for the token required.
- Business Justification: A business justification explaining the need for the access or integration.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note After manager approval, the flow provisions a new access token in HashiCorp Terraform.

## Integration

This template uses a preconfigured integration with HashiCorp Terraform in the fulfillment flow. The integration retrieves the account details and provisions a new access token during fulfillment. To use this integration, configure your HashiCorp Terraform credentials. To learn more about this third-party connector, see [HashiCorp Terraform Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_hashicorp_terraform.htm&type=5&language=en_US).