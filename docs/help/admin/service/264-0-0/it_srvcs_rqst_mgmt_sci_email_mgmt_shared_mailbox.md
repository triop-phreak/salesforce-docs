---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a382c16900d800a69a47cf8bb24cd47c23e7bbef8f4255d1f8e2392c1062a710
title: Request Shared Mailbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_email_mgmt_shared_mailbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_email_mgmt_shared_mailbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d48f399ad71f14cac9fe90047c50e375adbb5a43a64ed929feb1f165ecba4c
description: Deploy this template to provide employees with a standardized way to request for new shared mailboxes.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Shared Mailbox

Deploy this template to provide employees with a standardized way to request for new shared mailboxes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Mailbox Name: The name of the shared mailbox.
- Shared Mailbox Email: The email address for the shared mailbox.
- Member Email Addresses: The email addresses of members who will have access to the mailbox.
- Business Justification: The business justification for creating the shared mailbox.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Microsoft Entra ID in the fulfillment flow. To use this integration, ensure your Microsoft Entra ID credentials are configured. To learn more about this third-party connector, see [Microsoft Entra ID connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_entra_id.htm&type=5&language=en_US).