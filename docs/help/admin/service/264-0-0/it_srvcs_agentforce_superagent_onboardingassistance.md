---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3626a3f384429b85c53c56dea1cf4945bd2795137b3417af25d4fecd87a2bb6
title: AI Agent for Onboarding Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_agentforce_superagent_onboardingassistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_agentforce_superagent_onboardingassistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfaa116b8b3f1cc67373d5ff2fd48bd8ba7097236bf42924517142652a2a66e6
description: Onboarding Assistance is a conversational specialized AI agent that helps managers initiate employee onboarding processes. Use this agent to create onboarding requests for new hires and capture preliminary data to begin the onboarding workflow. This agent handles the primary intake for new employees.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# AI Agent for Onboarding Management

Onboarding Assistance is a conversational specialized AI agent that helps managers initiate employee onboarding processes. Use this agent to create onboarding requests for new hires and capture preliminary data to begin the onboarding workflow. This agent handles the primary intake for new employees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Catalog Items

This specialized agent automatically uses these SCI templates to fulfill your request. You can configure additional service catalog item templates to support similar applications and request types.

- [Onboard Employee](https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_emp_lfcycl_onbrd_emp.htm&type=5&language=en_US)

## Agent Actions

These actions run automatically during your conversation with the specialized agent.

- [Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_answrplcyquestion.htm&type=5&language=en_US)
- [Get Eligible Service Catalog Items](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getelgblesrvcecatalogitems.htm&type=5&language=en_US)
- [Execute Service Catalog Item Flow](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_executeservicecatalogitemflow.htm&type=5&language=en_US)
- [Get Product Launch Card](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_getproductlaunchcard.htm&type=5&language=en_US)
- [Create Incident For Employee](https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_createincidentforemployee.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Creating an onboarding request for a new hire

Scenario: Hiring manager Paul needs to initiate onboarding for a new software engineer starting next month.

- Paul: I need to start onboarding for our new hire, Jennifer Lee. She starts May 1st as a Senior Software Engineer.
- AI Agent: I can create that onboarding request. To confirm before I proceed, what department will Jennifer be in, and does she need any specialized equipment or software?
- Paul: She'll be in Platform Engineering, and she'll need a MacBook Pro and IntelliJ Ultimate license.
- AI Agent: The onboarding request has been created for Jennifer Lee starting May 1, 2026, as a Senior Software Engineer in Platform Engineering. A MacBook Pro and IntelliJ Ultimate license have been noted for provisioning. The IT team will prepare her equipment and accounts, and you'll receive an onboarding coordinator assignment within 24 hours.