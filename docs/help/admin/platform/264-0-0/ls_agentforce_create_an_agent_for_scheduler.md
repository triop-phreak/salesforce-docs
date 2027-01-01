---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1e8b71fd0288e2e1cbfb3e07aaa0d52c2f79d23e0d649b5d536ecd015306e8e
title: Create an Agent for Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_agentforce_create_an_agent_for_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_agentforce_create_an_agent_for_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3be04292dde3204af864cebd299622fdecd7df6234cdbba4475c2b5db556ff29
description: Use Agentforce templates to create an agent to manage appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create an Agent for Scheduler

Use Agentforce templates to create an agent to manage appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce enabled.</td></tr></tbody></table>

Before you begin, [set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US), [enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).

1. Follow the steps in [Create an Agent from a Template](https://help.salesforce.com/s/articleView?id=ai.agent_setup_type.htm&language=en_US).
2. In Setup, search for **Agents** and select **Agentforce Agents**.
    1. When creating a new agent, either select **Agentforce Service Agent** or **Scheduling**.
    2. In the list of subagents, verify that **Appointment Management For Scheduler** is added.
3. After creating the agent, update the Customer Verification subagent.
    
    1. For the agent that you created, click ![Image showing the quick action drop down icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_icon_quick_action_dropdown.png) and click **Open in Builder**.
    
    1. Click the **Customer Verification** subagent.
    2. Click **New Version**.
    3. Edit the Classification Description to update the first sentence to “Verifies the customer's identity before scheduling an appointment or granting access to sensitive data.”
    4. Edit the Scope to update the first sentence to “Your job is to authenticate the customer who has not yet been authenticated before scheduling an appointment or granting access to any sensitive data”
    5. Click **Save**.
    6. Reload the page to test your agent.