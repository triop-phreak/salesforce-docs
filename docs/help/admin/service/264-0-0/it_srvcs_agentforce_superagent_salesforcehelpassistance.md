---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae07b31a47be266110254f5bbfee09a2e47db51f3ee59faab8159a68c7131244
title: AI Agent for Salesforce Support Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_salesforcehelpassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_salesforcehelpassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6749053c00d8bb7180f1caf5810d7f246526477f4b27e1823e3e156b7a98128b
description: Salesforce Help Assistance is a conversational specialized AI agent that helps employees manage Salesforce access and resolve platform issues. Use this agent to provision new user accounts, modify role hierarchies and permission sets, troubleshoot platform errors, and resolve MFA lockouts. This agent streamlines Salesforce administration and CRM specific support.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Salesforce Support Resolution

Salesforce Help Assistance is a conversational specialized AI agent that helps employees manage Salesforce access and resolve platform issues. Use this agent to provision new user accounts, modify role hierarchies and permission sets, troubleshoot platform errors, and resolve MFA lockouts. This agent streamlines Salesforce administration and CRM specific support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Request Salesforce Password Reset](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_sf_pwd_rst.htm&type=5&language=en_US)
- [Report Salesforce Platform Issue](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_rpt_sf_plt_issue.htm&type=5&language=en_US)
- [Request Salesforce User Access](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_sf_usr_accss.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Requesting access to Salesforce for a new sales team member

Scenario: Sales Manager Kevin needs to set up Salesforce access for a new account executive.

- Kevin: I need to set up Salesforce access for our new account executive, Tyler Brooks. He starts on Monday.
- AI Agent: I can create that Salesforce account. To confirm before I proceed, what role should Tyler have, and does he need access to any specific permission sets like Advanced Forecasting or Marketing Cloud?
- Kevin: He should be an Account Executive role with access to Advanced Forecasting.
- AI Agent: The Salesforce account for Tyler Brooks has been created with the Account Executive role and Advanced Forecasting permission set. Login credentials and setup instructions will be sent to his company email by end of day Friday. He'll be prompted to set up MFA during his first login on Monday.