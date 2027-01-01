---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef5dc50d9cf53cacd09feccbe76250f9c1ac03a5e9470c8df3692891a6be8a8a
title: Request New Distribution List or Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_email_mgmt_dstrbtn_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_email_mgmt_dstrbtn_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c0979510432cf7ab2b63b53fb6d017fd88a63c5117c518cbb76ccedd2fcd71a
description: Deploy this template to provide employees with a standardized way to request for new email distribution lists or groups.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request New Distribution List or Group

Deploy this template to provide employees with a standardized way to request for new email distribution lists or groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Distribution List or Group Name: The name of the distribution list or group.
- Group Email: The list of members to add to distribution list or group.
- Member Email Addresses: The list of members to add to the distribution list or group.
- Business Justification: The business justification for creating the distribution list or group.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Microsoft Entra ID in the fulfillment flow. To use this integration, ensure your Microsoft Entra ID credentials are configured. To learn more about this third-party connector, see [Microsoft Entra ID connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_entra_id.htm&type=5&language=en_US).