---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 365bd40d27ec0a0b46d6be2de2ca5aa28e8eacf4895c55bdf146673fc564650e
title: Request New Email Account (with Microsoft Entra ID)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_email_mgmt_new_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_email_mgmt_new_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cee083cafd005d224d9b39ba371b8e1fe6f2d576e4ad84afe0d527bc895abac
description: Deploy this template to provide employees with a standardized way to request for new employee or role-specific email accounts.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request New Email Account (with Microsoft Entra ID)

Deploy this template to provide employees with a standardized way to request for new employee or role-specific email accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Employee ID: The employee identification number.
- Employee Name: The employee’s full name.
- Preferred New Email Address: The employee’s preferred new email address.
- Secondary Email: The secondary email address.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The fulfillment flow for this service process orchestrates automatic manager approval before fulfilling the request.

## Integration

This template uses a preconfigured integration with Microsoft Entra ID in the fulfillment flow. To use this integration, ensure your Microsoft Entra ID credentials are configured. To learn more about this third-party connector, see [Microsoft Entra ID connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_entra_id.htm&type=5&language=en_US).