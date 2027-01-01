---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d526e3c000de3e9e125bcbd101989e8e42f674967595b4572e14f2422d3fd927
title: Request Account Unlock for Colleague
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_acct_unlck_clleague.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_acct_unlck_clleague.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99986bcd83e74668317b8f1c2783143027f8c7326566997438b2da01ec009e31
description: Deploy this template to provide employees with a standardized way to request an account unlock for a colleague.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Account Unlock for Colleague

Deploy this template to provide employees with a standardized way to request an account unlock for a colleague.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Colleague Email Address: The registered email address of the colleague whose account requires unlocking.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Okta in the fulfillment flow. To use this integration, configure your Okta credentials. To learn more about this third-party connector, see [Okta Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_okta.htm&type=5&language=en_US).