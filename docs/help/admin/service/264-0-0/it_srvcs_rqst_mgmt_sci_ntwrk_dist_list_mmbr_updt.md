---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3994da855d69ae6d50c6a472578a5f07612c6593ba133037b956aea67e4942dc
title: Request Distribution List Membership Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_dist_list_mmbr_updt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_dist_list_mmbr_updt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8894f20ddee92b0924868cbf98214c4b3ae97e809edf702530ba83e689f8bd5f
description: Deploy this template to provide employees with a standardized way to request updates to an existing distribution list.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Distribution List Membership Update

Deploy this template to provide employees with a standardized way to request updates to an existing distribution list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Distribution List Name: The name of the distribution list for the membership update.
- Membership Action: The requested action, either adding or removing members from the distribution list.
- Member Email Addresses: The email addresses of the members that the request adds to or removes from the distribution list, up to 20 per request.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with your directory or mail system in the fulfillment flow. Use Flow Builder to configure this integration to match how your organization manages distribution lists.