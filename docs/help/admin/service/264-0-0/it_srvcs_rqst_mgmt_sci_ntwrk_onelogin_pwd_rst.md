---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c624beb2d3c2032b4cc3dea23d4f2aff6ffaf2afae86554158ae5d15628a44f1
title: Request Password Reset for OneLogin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_onelogin_pwd_rst.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_onelogin_pwd_rst.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fabbf0b395595e68d6fb4a155ab3714c2834f814891013a4540052adcf8d232
description: Deploy this template to provide employees with a standardized way to reset their OneLogin account password.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Password Reset for OneLogin

Deploy this template to provide employees with a standardized way to reset their OneLogin account password.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

This template doesn't collect any details through an intake form. The system identifies the requesting employee and processes the password reset for their own OneLogin account.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with OneLogin in the fulfillment flow. To use this integration, configure your OneLogin credentials. To learn more about this third-party connector, see [OneLogin Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_onelogin.htm&type=5&language=en_US).