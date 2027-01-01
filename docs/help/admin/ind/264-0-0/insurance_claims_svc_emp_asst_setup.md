---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e9cd0058b81f3fce3b88dc3fcc5c60d65e016f481b0320097a6b21c55cd03dd
title: Set Up the Claims Service Employee Assistance Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_emp_asst_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_emp_asst_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 674d4cea6a5b34bb4af17c0bbf841d25bae1dcc54e0aaaca396d1f73cb53bfbf
description: Use the Claims Service Employee Assistance template to create and configure an agent that helps your customer service representatives (CSRs) file insurance claims conversationally.
products:
  - Financial Services
release: "264"
---
# Set Up the Claims Service Employee Assistance Agent

Use the Claims Service Employee Assistance template to create and configure an agent that helps your customer service representatives (CSRs) file insurance claims conversationally.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

1. [Set up Einstein generative AI to get access to generative AI features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5).
2. [Turn on Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
3. Enable the Claims Service Employee Assistance template.
    1. From Setup, use the Quick Find box to find and select **Claims Service Assistance**.
    2. Turn on Claims Service Employee Assistance.
4. Assign these permission sets to admins who set up the Claims Service Employee Assistance agent.
    
    - FSC Insurance
    - Prompt Template Manager
5. Assign these permission sets to CSRs who interact with the Claims Service Employee Assistance agent.
    
    - FSC Insurance
    - Prompt Template User
6. In the profile for CSRs, turn on the Run Flows general user permission.
7. **Optional:** Customize the Claim Participant object and the built-in Create Claim Participant flow to store the participant's name.
    1. Create a custom text field on the Claim Participant object to store a participant's name (for example, `Participant_Name__c`). See [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US).
    2. Update the Create Claim Participant reference flow to map the text in the `name` input variable to your custom text field.
8. In Agentforce Studio, create an agent from the Claims Service Employee Assistance template. See [Create an Agent from an Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US).
9. Give users access to the Claims Service Employee Assistance agent. See [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5&language=en_US).