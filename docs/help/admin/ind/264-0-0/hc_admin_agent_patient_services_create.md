---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 527fadfe14dad16a1fa5d4410e50d650499f710143a43482df8956a676f2c234
title: Create an Agent for Provider Matching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agent_patient_services_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agent_patient_services_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2a3c11f7a71d565f6342ccfa344aaa5ce73e6a97c891e9d160351cb2bf7b202
description: Help your patients and members use Agentforce for finding care providers by creating an agent based on the Patient and Member Services template. Add the Provider Matching subagent to the agent. Provider Matching helps users find care providers or facilities based on preferences, such as provider location, specialty, and gender.
products:
  - Health
release: "264"
---
# Create an Agent for Provider Matching

Help your patients and members use Agentforce for finding care providers by creating an agent based on the Patient and Member Services template. Add the Provider Matching subagent to the agent. Provider Matching helps users find care providers or facilities based on preferences, such as provider location, specialty, and gender.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226234e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226234e68 ">To create an AI agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226234e68 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226234e68 ">To add a subagent to an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226234e68 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Default Agent </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&language=en_US&type=5) based on the Patient and Member Services template.
2. In the Subagents section, manage and customize your agent's [subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_manage.htm&language=en_US&type=5) and [actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&language=en_US&type=5).
    
    Verify the [Provider Matching](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_provider_matching.htm&type=5&language=en_US) subagent is added, and the subagent includes the Find Providers Info and Find Matching Providers actions.
3. In the Data section, select a data library. To create or manage data libraries, see [Setting Up Data Libraries](https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&language=en_US&type=5).
    
    It isn't necessary to configure Data 360 in this scenario as the Provider Matching agent uses Salesforce Health Cloud data only.
4. [Activate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).
5. Save your changes.
6. After creating the agent, go to the Users page to locate the selected Einstein Agent User record and assign the Provider Matching Access for AI Autonomous Agents (ASA) permission set.
    
    An active agent is ready for you to make it available to authenticated users on your Experience Cloud site.

- **[Subagent: Provider Matching](https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_topic_provider_matching.htm&release=264.0.0&type=5)**  
    The Provider Matching subagent helps patients and members quickly and efficiently find relevant healthcare providers. By automating and streamlining the provider search process, patients can quickly access accurate and personalized provider recommendations. This reduces the time and effort spent in searching for a provider, leading to an improved experience and ultimately better care outcomes.