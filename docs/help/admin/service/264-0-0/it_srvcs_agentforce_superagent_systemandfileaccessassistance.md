---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8d23716d421204b5f9fa7f6cd60cd27b9a7c5f160dddb6bec4407110b58996
title: AI Agent for System and File Access Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_systemandfileaccessassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_systemandfileaccessassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 383e9b86baa45f5d9c12139e169fa831f7874fa19a3d5ffe22a2e1cab4c73e8d
description: System and File Access Assistance is a conversational specialized AI agent that helps employees manage permissions for IT resources and shared folders. Use this agent to provision file share access, manage Active Directory group memberships, request database privileges, and revoke access rights. This agent streamlines identity and access management workflow.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for System and File Access Management

System and File Access Assistance is a conversational specialized AI agent that helps employees manage permissions for IT resources and shared folders. Use this agent to provision file share access, manage Active Directory group memberships, request database privileges, and revoke access rights. This agent streamlines identity and access management workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request User Removal from Active Directory](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_usr_rmvl_ad.htm&type=5&language=en_US)
- [Manage AD Group Membership](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_mgmt_ad_grp_mmbr.htm&type=5&language=en_US)
- [Request Application Access](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_app_accss.htm&type=5&language=en_US)
- [Request Database Access](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_it_cloud_db_accss.htm&type=5&language=en_US)
- [Request SharePoint Site Access](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_cllbrtn_sharepoint.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Requesting access to a shared network drive

Scenario: New team member Julie needs access to the Finance department's shared drive to access quarterly reports.

- Julie: I need access to the Finance shared drive to review Q1 reports for my analysis. Can you set that up?
- AI Agent: I can request that access for you. To confirm before I proceed, do you need read-only access or read-write permissions, and has your manager approved this request?
- Julie: Read-only is sufficient, and yes, my manager Karen Thompson approved it this morning.
- AI Agent: Your access request to the Finance shared drive has been submitted with read-only permissions based on manager approval from Karen Thompson. The request will be reviewed by the Finance data owner and typically processed within 2 hours. You'll receive an email notification when access is granted.