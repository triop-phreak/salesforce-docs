---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57eda580c4fd87293d5da8ca239192c7bbe18e90e94b74777ea4d9970f53f8cf
title: AI Agent for Google Workspace Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_googleworkspaceassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_googleworkspaceassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ff1a122bb9e8b96cdb16ae5fe36c69fb0eac70a88a2a2dab5ef1be14e35b38
description: Google Workspace Assistance is a conversational specialized AI agent that helps employees manage Google Workspace services and collaborative resources. Use this agent to provision shared drives, manage group memberships, transfer data ownership, and update user access levels. This agent maintains organizational governance and ensures project continuity.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Google Workspace Support

Google Workspace Assistance is a conversational specialized AI agent that helps employees manage Google Workspace services and collaborative resources. Use this agent to provision shared drives, manage group memberships, transfer data ownership, and update user access levels. This agent maintains organizational governance and ensures project continuity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Google Workspace Account](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_ggl_wrksp_acct.htm&type=5&language=en_US)
- [Request Add or Remove Group Members](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_add_rmv_grp_mmbrs.htm&type=5&language=en_US)
- [Request Ownership Transfer](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_ownrshp_trnsfr.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Creating a Shared Drive for a department

Scenario: Michelle needs to create a Shared Drive for the Marketing department to centralize campaign materials.

- Michelle: I need to create a Shared Drive for the Marketing team to store all our campaign assets. Can you set that up?
- AI Agent: I can create that Shared Drive for you. To confirm before I proceed, what should the drive be named, and how many team members need access initially?
- Michelle: Name it "Marketing Campaigns 2026" and add all 12 members of the marketing-team@company.com group.
- AI Agent: The Shared Drive "Marketing Campaigns 2026" has been created with all 12 members from the marketing-team group added as content managers. You've been set as the drive owner. The drive is ready to use and accessible from Google Drive.