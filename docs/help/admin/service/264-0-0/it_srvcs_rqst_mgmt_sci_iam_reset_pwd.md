---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 100955b8f5746289e68d9a14c199bc6dd280f3f9a13eb66477c8fe676c277faa
title: Reset Account Password
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_iam_reset_pwd.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_iam_reset_pwd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b46ad59fde9ccadf98928584080449d4307fad900c5aeda023d2b6e39f6aa56c
description: Deploy this template to provide employees with a standardized way to make self-service account password reset requests.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Reset Account Password

Deploy this template to provide employees with a standardized way to make self-service account password reset requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template does not capture any details from the employee.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Microsoft Entra ID in the fulfillment flow. To use this integration, ensure your Microsoft Entra ID credentials are configured. To learn more about this third-party connector, see [Microsoft Entra ID connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_entra_id.htm&type=5&language=en_US).