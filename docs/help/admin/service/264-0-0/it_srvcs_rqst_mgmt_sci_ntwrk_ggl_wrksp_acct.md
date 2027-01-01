---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef02b6527aa0369bd8df0033ad26ebfcc5b9a54cd7bf56fce46fd1dbce357507
title: Request Google Workspace Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_ggl_wrksp_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_ggl_wrksp_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33050536fb887fcf8af9098b58cbaed965c6c2b4065ba5d25953411ff96eb37d
description: Deploy this template to provide employees with a standardized way to request a new Google Workspace account.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Google Workspace Account

Deploy this template to provide employees with a standardized way to request a new Google Workspace account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- First Name: The first name of the new account holder.
- Last Name: The last name of the new account holder.
- Preferred Email: The preferred email address for the new account.
- Business Justification: A brief business justification for the account request.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.