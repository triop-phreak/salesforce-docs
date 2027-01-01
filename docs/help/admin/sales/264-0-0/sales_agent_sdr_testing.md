---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1edac7405e5cffd80239e1967fc6c9ca0389ec2016966ef0267b06c2fb85a89c
title: Testing Agentforce Engagement Actions and Email with Agentforce Builder Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88e1ffa766800772ff3e7cf174c2adcf9b60f30ef6e2c01e0b64647d70433ba5
description: When preparing to use Agentforce Engagement, you can ensure you’re satisfied with the agent’s work by testing how the agent generates and schedules its emails. When you test in Agentforce Builder, you can sanity check your agent’s subagents and actions individually.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Testing Agentforce Engagement Actions and Email with Agentforce Builder Preview

When preparing to use Agentforce Engagement, you can ensure you’re satisfied with the agent’s work by testing how the agent generates and schedules its emails. When you test in Agentforce Builder, you can sanity check your agent’s subagents and actions individually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and Einstein for Sales.</td></tr></tbody></table>

Agentforce Builder lets you test how your Engagement agent generates intro emails, nudges, and replies to prospect emails. For each use case scenario you want to test \[intro, nudge, reply\], start a new Agentforce Builder testing session by clicking **Refresh** in the side panel.

In Agentforce Builder, choose an agent action to test, enter testing scenario values, enter a specific utterance in the chat window, and view the resulting agent email.

- **[Testing Agentforce Engagement Introductory Emails in Agentforce Builder](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_test_intro_email.htm&release=264.0.0&type=5)**  
    To see how your Engagement agent generates initial emails to prospects using the prospect record details and the Draft Initial Outreach Email prompt template, use the Preview panel in Agentforce Builder.
- **[Testing Agentforce Engagement Nudge Emails in Agentforce Builder](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_test_nudge_email.htm&release=264.0.0&type=5)**  
    To see how your Engagement agent generates nudge emails to prospects who haven’t yet replied, use the Preview panel in Agentforce Builder. The agent generates nudge emails using the lead, contact, or person account record details and the Draft Nudge Email prompt template.
- **[Testing Agentforce Engagement Reply Emails in Agentforce Builder](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_test_reply_email.htm&release=264.0.0&type=5)**  
    To see how your Engagement agent generates reply emails to prospects, use the Preview panel in Agentforce Builder. The agent generates its reply email using the prospect’s email response and the Draft Generic Reply Email, Draft Meeting Request Email, Draft Question Answer Email, or Opt Out Lead prompt templates.