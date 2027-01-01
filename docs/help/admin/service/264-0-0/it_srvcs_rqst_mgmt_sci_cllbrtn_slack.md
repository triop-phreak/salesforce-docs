---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 940385279f36457ee1e1b362f2d5b1eb7c94b32a40e7664ad3f2602870e7e285
title: Create New Collaboration Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_cllbrtn_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_cllbrtn_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ce9c9815d0ae3826834d24bc99b08cc8e442bd055e9b09e60cc9603c53f82de
description: Deploy this template to provide employees with a standardized way to request for new team or project collaboration spaces.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create New Collaboration Space

Deploy this template to provide employees with a standardized way to request for new team or project collaboration spaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Channel or Workspace Name: The name of the channel or workspace to be created.
- Channel Description: The purpose and intended usage of the channel or workspace.
- Channel Type: The privacy type of the channel or workspace, such as Private or Public.
- Member Email Addresses: The list of employee email addresses to be added as members. You can add upto 20 email addresses.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Slack in the fulfillment flow. To use this integration, ensure you have [Slack set up in the org](https://help.salesforce.com/s/articleView?id=service.it_srvcs_slack_setup.htm&type=5&language=en_US).