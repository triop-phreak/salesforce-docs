---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcdda21d229c547f9d576b3e266a0de0e871ae6fc3c0c0dcfce0c271dea6b742
title: AI Agent for Application Support Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_applicationsupportassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_applicationsupportassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 960887496dcbdf42037ab78cefbb32bd68ac3aa7a5b2f1823f43a067d7d4456e
description: Application Support Assistance is a conversational specialized AI agent that helps employees troubleshoot third-party platform issues across the enterprise application suite. Use this agent to diagnose service disruptions, workflow errors, and functional failures in critical applications such as Concur, Okta, Slack, and Zoom. This agent provides knowledge-based solutions and creates incidents for unresolved issues.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Application Support Resolution

Application Support Assistance is a conversational specialized AI agent that helps employees troubleshoot third-party platform issues across the enterprise application suite. Use this agent to diagnose service disruptions, workflow errors, and functional failures in critical applications such as Concur, Okta, Slack, and Zoom. This agent provides knowledge-based solutions and creates incidents for unresolved issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Unlimited and Enterprise editions with AI Agent for Employees add-on.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Report Application Issues](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_rpt_app_issues.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Reporting a service disruption in Slack

Scenario: David is experiencing connectivity issues with Slack and can't send messages to his team channels.

- David: I can't send messages in Slack. It keeps saying "Failed to send" every time I try.
- AI Agent: I can help troubleshoot your Slack connectivity issue. To confirm before I proceed, are you able to receive messages from others, or is the issue only with sending?
- David: I can see messages from others, but I can't send anything or upload files.
- AI Agent: I've created incident INC-008934 to investigate your Slack sending issue. The application support team reviews your connectivity logs and reaches out within 2 hours. You can track the incident status in your ticket dashboard.