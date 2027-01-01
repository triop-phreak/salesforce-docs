---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8441ea7545336c9bea2c82c521486ba368b37b13b5e6f55285c61fdf0cf4741
title: Create an Agent for Home Healthcare Visit Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38a457cb3be0a9989e4d3793547816c3c0d8a3ef6234fafaf68eff93883d95f9
description: Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.
products:
  - Health
release: "264"
---
# Create an Agent for Home Healthcare Visit Scheduling

Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d217625e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217625e66 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217625e66 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217625e66 ">To add a subagent to an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217625e66 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) based on the Home Healthcare Visit Scheduling template.
2. In Agentforce Builder, these subagents are available with the Home Healthcare Visit Scheduling template.
    
    - [Home Healthcare Scheduling Request](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_scheduling_request.htm&release=264.0.0&type=5 "The Home Healthcare Scheduling Request subagent determines the user’s intent and routes each request to the corresponding subagent for scheduling, general questions, general conversation, or escalation.")
    - [Home Healthcare Patient Identification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_patient_identification.htm&release=264.0.0&type=5 "The Home Healthcare Patient Identification subagent identifies the patient and resolves them to a Salesforce Account. It maintains patient context for the scheduling workflow and does not schedule the visits.")
    - [Home Healthcare Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_scheduling.htm&release=264.0.0&type=5 "The Home Healthcare Scheduling subagent guides the user through the home healthcare scheduling workflow by collecting and validating visit details, confirming the plan, and routing the confirmed request to the appropriate start-of-care, recurring, or manual scheduling subagent. It does not schedule visits directly.")
    - [Home Health Start of Care Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_start_of_care_visit_scheduling.htm&release=264.0.0&type=5 "The Home Health Start of Care Visit Scheduling subagent validates the confirmed scheduling plan, creates the patient’s start-of-care home healthcare visit, and reports the result. This subagent does not gather scheduling information.")
    - [Home Healthcare Recurring Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_recurring_visit_scheduling.htm&release=264.0.0&type=5 "The Home Healthcare Recurring Visit Scheduling subagent validates the confirmed scheduling plan, creates recurring home healthcare visits with automatic care resource assignment, and reports the result.")
    - [Home Healthcare Open-ended Recurring Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_open_ended_recurring_visits.htm&release=264.0.0&type=5 "The Home Healthcare Open-ended Recurring Visits subagent manages the automated scheduling of open-ended, recurring home healthcare visits based on a patient's care service visit plan. It creates upcoming visits using the defined scheduling inputs.")
    - [Home Health Request Escalation](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_request_escalation.htm&release=264.0.0&type=5 "The Home Health Request Escalation subagent handles user requests to escalate the conversation to a human support representative. If the escalation is unsuccessful, it offers to create a support case instead.")
    - [Home Healthcare General Conversation](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_general_conversation.htm&release=264.0.0&type=5 "The Home Healthcare General Conversation subagent handles greetings, well-being checks, thanks, and farewells with brief, courteous responses. It mentions scheduling only when the user expresses an intent to schedule a home healthcare visit.")
    - [Home Healthcare General Questions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_general_questions.htm&release=264.0.0&type=5 "The Home Healthcare General Questions subagent provides concise, helpful answers to general questions about hours of operation, contact methods, pricing and billing basics, and support documentation.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note No additional configuration is required to begin using the agent.
3. Activate the agent.
4. Save your changes.

After creating the agent, grant users permission to use it. Ensure that the permission sets or profiles assigned to your agent users include access to your Employee Agent type agent. See [Manage Employee Agent Access in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US&type=5).

- **[Subagent: Home Healthcare Scheduling Request](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_scheduling_request.htm&release=264.0.0&type=5)**  
    The Home Healthcare Scheduling Request subagent determines the user’s intent and routes each request to the corresponding subagent for scheduling, general questions, general conversation, or escalation.
- **[Subagent: Home Healthcare Patient Identification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_patient_identification.htm&release=264.0.0&type=5)**  
    The Home Healthcare Patient Identification subagent identifies the patient and resolves them to a Salesforce Account. It maintains patient context for the scheduling workflow and does not schedule the visits.
- **[Subagent: Home Healthcare Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_scheduling.htm&release=264.0.0&type=5)**  
    The Home Healthcare Scheduling subagent guides the user through the home healthcare scheduling workflow by collecting and validating visit details, confirming the plan, and routing the confirmed request to the appropriate start-of-care, recurring, or manual scheduling subagent. It does not schedule visits directly.
- **[Subagent: Home Health Start of Care Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_start_of_care_visit_scheduling.htm&release=264.0.0&type=5)**  
    The Home Health Start of Care Visit Scheduling subagent validates the confirmed scheduling plan, creates the patient’s start-of-care home healthcare visit, and reports the result. This subagent does not gather scheduling information.
- **[Subagent: Home Healthcare Recurring Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_recurring_visit_scheduling.htm&release=264.0.0&type=5)**  
    The Home Healthcare Recurring Visit Scheduling subagent validates the confirmed scheduling plan, creates recurring home healthcare visits with automatic care resource assignment, and reports the result.
- **[Subagent: Home Healthcare Open-ended Recurring Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_open_ended_recurring_visits.htm&release=264.0.0&type=5)**  
    The Home Healthcare Open-ended Recurring Visits subagent manages the automated scheduling of open-ended, recurring home healthcare visits based on a patient's care service visit plan. It creates upcoming visits using the defined scheduling inputs.
- **[Subagent: Home Health Request Escalation](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_request_escalation.htm&release=264.0.0&type=5)**  
    The Home Health Request Escalation subagent handles user requests to escalate the conversation to a human support representative. If the escalation is unsuccessful, it offers to create a support case instead.
- **[Subagent: Home Healthcare General Conversation](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_general_conversation.htm&release=264.0.0&type=5)**  
    The Home Healthcare General Conversation subagent handles greetings, well-being checks, thanks, and farewells with brief, courteous responses. It mentions scheduling only when the user expresses an intent to schedule a home healthcare visit.
- **[Subagent: Home Healthcare General Questions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_home_healthcare_general_questions.htm&release=264.0.0&type=5)**  
    The Home Healthcare General Questions subagent provides concise, helpful answers to general questions about hours of operation, contact methods, pricing and billing basics, and support documentation.