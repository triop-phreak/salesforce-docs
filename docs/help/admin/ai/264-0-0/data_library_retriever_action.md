---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a2f6bb1a0063d207ba0afb60c1a1bca87b77acaffcd5a39cc14d2fd21d817e3
title: Use a Retriever Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/data_library_retriever_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b944b89b35a32c375577e51d4c8d525a5f9cdfa8ec00ec9999d718ab872f966c
description: Give your agents flexible, targeted access to the right data at the right time. Retriever actions let agents tap into multiple data libraries within a single workflow. Attach multiple actions to each subagent and customize them with your own instructions to fine-tune data usage.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Use a Retriever Action

Give your agents flexible, targeted access to the right data at the right time. Retriever actions let agents tap into multiple data libraries within a single workflow. Attach multiple actions to each subagent and customize them with your own instructions to fine-tune data usage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145675e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145675e70 ">To set up Agentforce Data Libraries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145675e70 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&amp;language=en_US&amp;type=5" target="_blank">Data Cloud admin</a> AND <a href="https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&amp;language=en_US&amp;type=5" target="_blank">System Administrator</a> permissions.</td>

          </tr>
        </tbody>
      </table>

To set up Agentforce Data Libraries, you must have Data 360 [set up](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5).

To create a retriever action:

1. In the Agentforce Asset Library, go to **Actions** and click **New Agent Action**.
2. For Reference Action Type, select **Retriever**.
3. For the Reference Action, select the retriever. Only Individual retrievers or retrievers created for express libraries are available.
4. Enter a name and API name. Click **Finish**.

The action is now available as a retriever action in the asset library and can be added to your agents.

1. Under Apps, open **Agentforce Studio** and select your target agent.
2. From Agentforce Builder, in the Explorer panel, for any subagent click **+**. Select **Add from Asset Library**.
    
    ![Agentforce Builder Explorer panel with the Add from Asset Library option selected for a subagent.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library/data_library_retriever_action_add_from_asset_library.png)
3. In the asset library, search for your retriever action. The retriever action is added to your subagent.
    
    ![Asset Library search results showing a Get Information from retriever action selected, with the Add to Agent button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library/data_library_retriever_action_asset_library_search.png)
4. On the retriever action detail page, under the reference action, review and customize the action. Add specific instructions to fine-tune how the retrieved data is used by the agent, ensuring each task is powered by the right information.
    
    ![Retriever action detail page showing the reference action and the instructions field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library/data_library_retriever_action_detail_page.png)
5. When you add a retriever action to your subagent, the system creates a local copy specific to that agent version. Because this is a local copy, any changes you make are unique to this version and do not affect other subagents, other agents, or the original action in the asset library.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_warning.png)
    
    Warning For each retriever action, ensure all required input fields are completed. Missing inputs will cause the action to fail.
6. To give your agent access to multiple data sources, repeat these steps to add retriever actions.

Once the data library status is Ready you can preview and test the retriever actions in [Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&type=5&language=en_US) or [Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_knowledge_sources.htm&type=5&language=en_US).