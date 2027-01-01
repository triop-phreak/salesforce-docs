---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51cc0e706ea150bffd94c8a826c93f7a1187349a60b220949d05c3426d755c29
title: Banking Relationship Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_relationship_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_relationship_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49ee157592ad07f3b69c62bf3a31fcebf457857a85da7a291d4334a023c1096f
description: Elevate your relationship teams’ ability to manage client meeting activities more efficiently with Agentforce Banking Relationship Assistance, a personal AI Assistive Agent integrated into Financial Services CRM. This assistive agent automates routine meeting tasks and helps relationship managers easily capture and understand client interactions, updating related records effortlessly. With Banking Relationship Assistance Agent, relationship managers can quickly identify new opportunities, log them in the system, and align proactively by using actionable insights on clients' evolving needs, action items, and key business decisions. Use the power of Agentforce to smartly anticipate your client’s future needs, challenges, or changes and drive more meaningful interactions.
products:
  - Financial Services
release: "264"
---
# Banking Relationship Assistance

Elevate your relationship teams’ ability to manage client meeting activities more efficiently with Agentforce Banking Relationship Assistance, a personal AI Assistive Agent integrated into Financial Services CRM. This assistive agent automates routine meeting tasks and helps relationship managers easily capture and understand client interactions, updating related records effortlessly. With Banking Relationship Assistance Agent, relationship managers can quickly identify new opportunities, log them in the system, and align proactively by using actionable insights on clients' evolving needs, action items, and key business decisions. Use the power of Agentforce to smartly anticipate your client’s future needs, challenges, or changes and drive more meaningful interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US) before you implement Agentforce for your company as per your requirements.

The Banking Relationship Assistance includes these standard subagents:

[Pre-Meeting Assistance for Relationship Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_rela_asst_topic_premeeting.htm&release=264.0.0&type=5 "Helps relationship managers effectively prepare for meeting activities. Extracts information from one or more objects and generates a tearsheet. Users can specify the name, template, and format using data from records and an input editor directly within the conversation.")

Helps relationship managers effectively prepare for meeting activities. Extracts information from one or more objects and generates a tearsheet. Users can specify the name, template, and format by using data from records and an input editor directly within the conversation.

[Post-Meeting Assistance for Relationship Management](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_rela_asst_topic_postmeeting.htm&release=264.0.0&type=5 "Helps relationship managers manage post-meeting activities at the banks. Organizes meeting notes according to the user’s inputs and creates records for interaction, interaction summary, and interaction attendee. Shows meeting interest tags, logs relevant opportunities, updates account plans, sends emails, and defines follow-up tasks based on meeting discussions.")

Helps relationship managers manage post-meeting activities at the banks. Organizes meeting notes according to the user’s inputs and creates records for interaction, interaction summary, and interaction attendee. Logs relevant opportunities, updates account plans, sends emails, and defines follow-up tasks based on meeting discussions.

The Banking Relationship Assistance subagents include these actions and associated flows. To configure any element of the flows, see [Automate Your Business Processes with Salesforce Flow](https://help.salesforce.com/s/articleView?id=platform.platform_automation.htm&language=en_US).

   
| Agent Action | Reference Action Type & Name | Reference Action Description | Customization Option |
| --- | --- | --- | --- |
| [Create Interaction](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interaction.htm&language=en_US) | Flow: Create Interaction | Creates an interaction record using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Create Interaction Summary](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interactionsum.htm&language=en_US) | Flow: Create Interaction Summary | Creates an interaction summary record using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Create Account Plan Objective](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_accountplanobj.htm&language=en_US) | Flow: Create Account Plan Objective | Creates an account plan objective record by using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Create Interaction Attendee](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interactionattendee.htm&language=en_US) | Flow: Create Interaction Attendee | Creates an interaction attendee record by using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Create Account Plan Objective Measure](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_accountplanobjmeas.htm&language=en_US) | Flow: Create Account Plan Objective Measure | Creates an account plan objective measure record by using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Restructure Meeting Notes](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_restruct_meeting_notes.htm&language=en_US) | Flow: Get Recent Opportunities and Account Plan Objectives | Gets the ten most recently modified opportunity records and an account plan objective record associated with the ID of the account record passed into the flow. The flow then gets the ten most recently modified account plan objective records associated with an account plan record and sends those details to the associated prompt template as prompt instructions. | You can apply additional filters to retrieve specific Opportunities or Account Plan Objectives, or adjust the number of records to fetch. |
| [Create Opportunity Based on Meeting Notes](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_meeting_opportunity.htm&language=en_US) | Flow: Create Opportunity | Creates an opportunity record by using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |
| [Get Interactions By Date Range](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_interactions_range.htm&language=en_US) | Flow: Get Interactions By Date Range | Gets the ten most recent interaction records that are associated with an account. The flow then filters these interaction records to return only those that occur within a given date range. | You can apply more filters to retrieve interactions or modify the formula for the match calculation. |
| [Create Interest Tag](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_interest_tag.htm&language=en_US) | Flow: Create Interest Tag | Extracts interest tags from the meeting notes. The flow sends those details to the associated prompt template as prompt instructions to show the extracted interest tags. | You can configure this flow to match your business logic and validation requirements. |
| [Create Summary Document](https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_smry_doc.htm&language=en_US) | Flow: Create Summary Document | Creates a document generation process record by using the details passed into the flow. | You can configure this flow to match your business logic and validation requirements. |

## Explore and Learn

Watch this video to understand how you can use Banking Relationship Assistance.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png)Banking Relationship Assistance](https://salesforce.vidyard.com/watch/6Te7z6svcRyE8trDEA1vUm).

- **[Considerations for Agentforce Banking Relationship Assistance](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_rela_asst_considerations.htm&release=264.0.0&type=5)**  
    Before creating an agent using the Banking Relationship Assistance template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Set Up Banking Relationship Assistance](https://help.salesforce.com/s/articleView?id=ind.admin_relationship_assistance_setup.htm&release=264.0.0&type=5)**  
    Agentforce Employee agents help employees increase productivity, automate repetitive tasks, analyze data, personalize experiences, and handle creative tasks. Use the Banking Relationship Assistance template of type Agentforce Employee Agent to quickly get an agent up and running for your company's relationship teams. Or customize the template to include subagents and actions specific to your departmental needs.
- **[Banking Relationship Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.fsc_agent_rela_asst_topics_parent.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Banking Relationship Assistance contains a library of standard topics designed for relationship management use cases in the banking sector.