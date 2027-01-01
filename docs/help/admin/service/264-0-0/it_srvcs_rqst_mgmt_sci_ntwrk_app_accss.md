---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f42075e3bc92f624fb2dd272e725f3a95ad3a933a5e4639b1536b490585b553
title: Request Application Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_app_accss.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_app_accss.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 990f19dee885743338d208a96aafc5c199a5427801db95a88cc5036eb7198091
description: Deploy this template to provide employees with a standardized way to request application access.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Application Access

Deploy this template to provide employees with a standardized way to request application access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Application Name: The name of the application for which the employee requests access.
- Business Justification: The business justification for the application access request.
- Access Duration: The length of time that the employee needs access.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The flow routes the request for manager approval and, after approval, triggers an automated API call to provision time-bound application access.

## Integration

This template uses a preconfigured integration with an identity and access management system. The integration performs the automated application access provisioning with time-bound controls during fulfillment. To use this integration, configure credentials for the identity and access management system.