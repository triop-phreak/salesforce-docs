---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6540bb51e5f030707645b8056ae9edda7a78a5a03c76cd8cb61c5064cd5c729f
title: Create an Express Library (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_setup_express_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_setup_express_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98b657676abe0a878c41b9bbf065dbbccef4b062de34cbc4d5595440d89e450f
description: Quickly add one or more express libraries to ground your agent in trusted information, without consuming Data 360 credits.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create an Express Library (Beta)

Quickly add one or more express libraries to ground your agent in trusted information, without consuming Data 360 credits.

### Required Editions

When you create an express library, Agentforce uploads your files, indexes them, and creates a [retriever action](https://help.salesforce.com/s/articleView?id=ai.data_library_retriever_action.htm&release=264.0.0&type=5 "Give your agents flexible, targeted access to the right data at the right time. Retriever actions let agents tap into multiple data libraries within a single workflow. Attach multiple actions to each subagent and customize them with your own instructions to fine-tune data usage.") that fetches information from the index. Agentforce then adds the retriever action to your agent so that it can use the information in your files To compare express libraries and data libraries, see [What Are Express Libraries? (Beta)](https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&release=264.0.0&type=5 "Data Library Express enhances the accuracy of Agentforce agents by connecting them to your text-based information. Express libraries don't consume Data 360 credits, and Agentforce creates them in seconds. Add multiple express libraries to an agent, and then customize the agent's instructions for each library's task.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205198e52">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205198e52 ">To manage AI agent data sources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205198e52 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&amp;language=en_US" target="_blank">Data Cloud User</a> permission set AND System
              Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Agentforce Studio**, and then open your agent.
2. Click the plus sign (**+**) next to your subagent, and then select **Upload Files to data library**.
    
    ![Upload Files to data library option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library_express/UploadFilesDLE.png)
3. Select the files to add to your express library.
4. Enter a label and description for the retriever action. Your subagent uses the description to decide when to use your express library, so make the description clear and specific.
    
    ![New retriever action window with fields for the action label and description](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library_express/new-retriever-action.png)
5. Click **Create and Open**. The express library page opens and shows the upload and indexing status of your files. When the status of your files is Ready, your express library is ready to use.
    
    ![Uploaded file with a Ready status after indexing finishes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/data_library_express/ADL-express-index-ready.png)
6. Update the subagent reasoning instructions with information about when and how to use the action. For example, the instructions for an FAQ on collective bargaining might read "Your job is solely to help answer questions about the collective bargaining agreement for employees of Oregon's public universities by using the provided action. If the customer's question is too vague or general, ask for more details and clarification to give a better answer."
7. Save your agent. Agentforce adds the retriever action to the asset library and adds a local copy to your agent."

Your agent is ready to preview.