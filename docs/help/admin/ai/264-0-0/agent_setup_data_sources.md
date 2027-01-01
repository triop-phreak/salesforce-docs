---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddc538b0581e313745918287264ba09741e7a5605186b07976018425abf3e6b9
title: Use the Answer Questions with Knowledge Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_setup_data_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb867755db62606d96dd56e2be98991faaf511980f2fab3b5c2ca947bb27ea1a
description: Connect your agent to a data library for well-formatted, structured answers with citations. This action uses a pre-formatted prompt template and is ideal when you want clean, sourced responses to user queries.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Use the Answer Questions with Knowledge Action

Connect your agent to a data library for well-formatted, structured answers with citations. This action uses a pre-formatted prompt template and is ideal when you want clean, sourced responses to user queries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180987e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180987e73 ">To manage AI agent data sources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180987e73 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&amp;language=en_US" target="_blank">Data Cloud Architect permission
                set</a> AND System Administrator profile</td>

          </tr>
        </tbody>
      </table>

To use Agentforce Data Libraries, you must have Data 360 [set up](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5). Data libraries consume Data 360 credits.

Before you add a data library to an agent, make sure it is assigned the Answer Questions with Knowledge action.

1. Under Apps, open **Agentforce Studio** and select your target agent.
2. Under the **Data** tab, use the dropdown menu to select an existing library. To create a new one, click **Go to Agentforce Data Library**. Ensure the library status is Ready.
3. To include citations in the agent's output, select **Show Sources**.
    
    The Answer Questions with Knowledge Action uses the data sources defined in your data library to ground the LLM responses.
    
    ![Add data library window with Show Sources box selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library/data_library_add_data.png)

Once the data library status is Ready you can preview and test the Answer Questions with Knowledge action in Agentforce Builder or [Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_knowledge_sources.htm&type=5&language=en_US).

#### See Also

- [Agentforce Platform | Answer Questions with Knowledge](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_answer_questions_with_knowledge.htm&release=264.0.0&type=5 "Answers a question from a user based on information from relevant knowledge articles and uploaded files.")
- [_Trailhead_: Retrieval Augmented Generation: Quick Look](https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look)
- [Using Retrieval Augmented Generation](https://help.salesforce.com/s/articleView?id=data.c360_a_rag_overview.htm&type=5&language=en_US)