---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16562435ca183767d5c294a720c1bb995b4f46d9e98ae99075b0f097006963a0
title: AI Agent for SharePoint Support Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_sharepointassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_sharepointassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a36511e74d6e7e5881f341d94fa84ba4153b1b235d471453da9323819da852f
description: Sharepoint Assistance is a conversational specialized AI agent that helps employees manage SharePoint sites and collaborate securely. Use this agent to provision or delete site collections, grant or revoke user permissions, manage access levels, and troubleshoot synchronization errors. This agent facilitates enterprise collaboration.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for SharePoint Support Resolution

Sharepoint Assistance is a conversational specialized AI agent that helps employees manage SharePoint sites and collaborate securely. Use this agent to provision or delete site collections, grant or revoke user permissions, manage access levels, and troubleshoot synchronization errors. This agent facilitates enterprise collaboration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request SharePoint Site Access](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_cllbrtn_sharepoint.htm&type=5&language=en_US)
- [Request Site Deletion](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_site_dltn.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Granting access to a SharePoint site

Scenario: Project Manager Helen needs to give her new contractor access to the project SharePoint site.

- Helen: I need to give access to our project SharePoint site for contractor Mike Johnson. He needs to view and edit documents.
- AI Agent: I can grant that SharePoint access. To confirm before I proceed, which site is this for, and should Mike have "Edit" permissions or "Full Control"?
- Helen: It's the "Project Phoenix" site, and Edit permissions are sufficient.
- AI Agent: Mike Johnson has been granted Edit permissions to the "Project Phoenix" SharePoint site. He'll receive an email invitation to access the site and can start viewing and editing documents immediately. His access is configured as a contractor account with a 90-day review period.