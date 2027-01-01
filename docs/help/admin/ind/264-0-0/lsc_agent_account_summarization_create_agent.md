---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a9e98aa01947fc5f1622c13a25f00c03924d4f6c8005f8eb5d2c881536eb754
title: Create an Agent for Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_agent_account_summarization_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ee8a0762b59bdd0858e0a75267db65e93f189a171f35f5fdba0f31a612b49a6
description: Provide key account managers, field sales agents, and medical science liaisons with intelligent agents who summarize information from multiple data points and offer key insights that support planning initiatives before a visit. Use predefined agent templates to configure agents that cater to the specific needs of personas in Life Sciences.
products:
  - Life Sciences
release: "264"
---
# Create an Agent for Account Summarization

Provide key account managers, field sales agents, and medical science liaisons with intelligent agents who summarize information from multiple data points and offer key insights that support planning initiatives before a visit. Use predefined agent templates to configure agents that cater to the specific needs of personas in Life Sciences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud for Customer Engagement Add-on license, Agentforce for Life Sciences Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder. Also available with Einstein GPT Trust and Genie Data Platform Starter add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34255e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34255e66 ">To build and manage Employee agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34255e66 ">
              <p>Manage AI Agents and Manage Agentforce Employee Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

The Key Account Management agent template, the Medical Science Liaison agent template, and the Life Sciences Field Sales agent template are all based on the Agentforce Employee Agent agent type. All three templates are all provisioned with the Pre Visit Planning topic, and are geared towards the following personas in Life Sciences.

- The Key Account Management agent template helps key account managers obtain a holistic view of a provider in the context of broader organizational goals and strategies.
- The Medical Science Liaison agent template helps medical science liaisons (MSLs) drive more focused discussions by helping them stay informed about the key opinion leader's profile, research interests, and clinical trials.
- The Life Sciences Field Sales agent template helps sales reps prepare for visits by helping them gain a deeper understanding of a provider's prescribing habits, past interactions, and key interests.

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_type.htm&type=5&language=en_US) based on the Key Account Management, Medical Science Liaison, or the Life Science Field Sales template.
2. Verify that Generate Healthcare Provider Summary action and the Identify Record by Name action were added to the agent, and click **Next**.
3. Enter a name for the company the agent represents, and click **Next**.
4. Click **Create**.
5. Activate your agent.

- **[Agent Topic: Pre Visit Planning](https://help.salesforce.com/s/articleView?id=ind.lsc_agent_account_summarization_topic_visit_planning.htm&release=264.0.0&type=5)**  
    The Pre Visit Planning topic helps optimize customer interactions by providing informed, personalized insights and summaries. The topic processes the user's utterances to extract the provider's name and the user's territory, and calls the Identify Record By Name action and the Generate Healthcare Provider Summary action to generate account summaries.