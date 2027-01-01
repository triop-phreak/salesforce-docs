---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d28bf01ab831758b2cee9831a1b0cebee0eeeb805ab2fc2b36549e9d86f7c24d
title: "Set Up Agentforce for Financial Services: Insurance Service Assistance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab7d5da1a51692b8def629d847a6d1e7cee02e80abac5ca8ce877193b53ede1f
description: Turn on Einstein and Agentforce, assign permissions, and then create and activate the agent.
products:
  - Financial Services
release: "264"
---
# Set Up Agentforce for Financial Services: Insurance Service Assistance

Turn on Einstein and Agentforce, assign permissions, and then create and activate the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

1. [Set up Einstein generative AI to get access to generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
2. [Turn on Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
3. Enable the Insurance Service Assistance template.
    1. From Setup, use the Quick Find box to find and select the Insurance Service Assistance template.
    2. Turn on Insurance Service Assistance.
4. Assign these permission sets to admins who set up the Insurance Service Assistance agent.
    
    - FSC Insurance
    - Prompt Template Manager
5. Assign these permission sets to insurance reps who interact with the Insurance Service Assistance agent.
    
    - FSC Insurance
    - Prompt Template User
6. In the profile for insurance reps, turn on the Run Flows general user permission.
7. In Agent Studio, create an agent from the Insurance Service Assistance template. See [Create an Agent from an Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US).
8. Give users access to the Insurance Service Assistance agent. See [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US).