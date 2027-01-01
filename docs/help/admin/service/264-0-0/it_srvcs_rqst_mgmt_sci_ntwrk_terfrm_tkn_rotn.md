---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9922bed6c74f22393a0d87f2ab612cdda73808386c5f73d1b81b652c01c8099b
title: Request Terraform Token Rotation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_terfrm_tkn_rotn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_terfrm_tkn_rotn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0421318caba4f7912d7206cce293987a15666b22aa1bbe59b494044120c8f11e
description: Deploy this template to provide employees with a standardized way to request the rotation of an existing token.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Terraform Token Rotation

Deploy this template to provide employees with a standardized way to request the rotation of an existing token.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Token Name: The name or description of the security token selected for rotation.
- Business Justification: A brief business justification for the rotation request.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note After manager approval, the flow deletes the existing token and provisions a new replacement token in HashiCorp Terraform.

## Integration

This template uses a preconfigured integration with HashiCorp Terraform in the fulfillment flow. The integration retrieves the account's unique identifier during intake and deletes the existing token and provisions a replacement token during fulfillment. To use this integration, configure your HashiCorp Terraform credentials. To learn more about this third-party connector, see [HashiCorp Terraform Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_hashicorp_terraform.htm&type=5&language=en_US).