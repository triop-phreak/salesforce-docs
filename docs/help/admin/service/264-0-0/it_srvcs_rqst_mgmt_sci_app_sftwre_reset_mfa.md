---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0942cf935fe4cf19ddb71d2c21638c0c3c9736e2296738fdbe4b433b6232328e
title: Reset Multi-Factor Authentication (MFA)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_reset_mfa.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_reset_mfa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af31b4de61eb82b1159aa1c39650c38f85fe6e65045e7e951600cd9706c6beb
description: Deploy this template to provide employees with a standardized way to request for Multi-Factor Authentication (MFA) reset in case of lost or compromised credentials.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Reset Multi-Factor Authentication (MFA)

Deploy this template to provide employees with a standardized way to request for Multi-Factor Authentication (MFA) reset in case of lost or compromised credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Reason for Reset: A brief explanation for the MFA reset request, such as a lost or damaged device, a new device setup, or issues with the authentication app.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Okta in the fulfillment flow. To use this integration, ensure your Okta credentials are configured. To learn more about this third-party connector, see [Okta Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_okta.htm&type=5&language=en_US).