---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae9db618c3c44898693511b12482612e33f362844d3139110d6d86d66c4d9a22
title: Set Up the Recruitment FAQ Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_recruitment_faq_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_recruitment_faq_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a8b285e6038138049c61eeca765e5d9a8c189233dc5abbaaad4f7c915e181f
description: Set up and deploy the Recruitment FAQ agent on your Experience Cloud site to assist potential job applicants.
products:
  - Public Sector
release: "264"
---
# Set Up the Recruitment FAQ Agent

Set up and deploy the Recruitment FAQ agent on your Experience Cloud site to assist potential job applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

1. Create and activate the agent.
    1. From Setup, in the **Quick Find** box, enter Agents, and then select **Agentforce Agents**.
    2. Select **Create from Template** and select **Agentforce Service Agent**.
    3. Select the **Recruitment FAQ** subagent.
    4. Configure the welcome message to include the disclaimer notifying the end user that they are interacting with an AI and that the output may need verification.
    5. Activate the agent.
2. Set up user access for the Digital Agent user.
    
    The agent runs in the context of the Digital Agent user.
    
    1. Assign the **AgentforceForPublicSectorPslForAIAgents** permission set license to the Digital Agent user.
3. Deploy the agent to your Experience Cloud site.
    1. From **Experience Builder**, add the **Embedded Messaging** component to your career portal.
    2. Route conversations to your agent by creating an inbound Omni-Channel flow.
    3. In the flow's **Route Work** action, select **Agentforce Service Agent** as the type and select your specific Recruitment FAQ agent.