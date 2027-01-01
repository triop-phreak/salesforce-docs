---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29c083edfe4c4cb540153ff4929665632fa493ca102f70f0ff756684f8e495f7
title: Request Group or Team Owner Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_grp_team_ownr_chng.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_grp_team_ownr_chng.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8688a7c0dba2247525ed88730dfdf9bb043835da313f7514aad965398a30451f
description: Deploy this template to provide employees with a standardized way to request a change of owner for a Microsoft Entra group or team.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Group or Team Owner Change

Deploy this template to provide employees with a standardized way to request a change of owner for a Microsoft Entra group or team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Group Name: The name of the Microsoft 365 group or team for the ownership change.
- Current Group Owner: The username or identifier of the current group owner.
- New Owner: The username or identifier of the user who becomes the new group owner.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Microsoft Entra in the fulfillment flow. To use this integration, configure your Microsoft Entra credentials. To learn more about this third-party connector, see [Microsoft Entra ID Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_microsoft_entra_id.htm&type=5&language=en_US).