---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec9804b852c59070b6e16fd3e3a4976f05fc06f522c4bedd0bbe4681dbdf362
title: Customize the Grounded Service Replies Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_replies_prompt_template_customize_grounded.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_replies_prompt_template_customize_grounded.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad41c09aeea308894f42409fdfdfb097a4446fd3a3ffe0ff48ad7b4f60f825ca
description: Add custom instructions to the prompt without building a template from scratch by creating a version of the standard Service Replies prompt templates.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Customize the Grounded Service Replies Prompt Templates

Add custom instructions to the prompt without building a template from scratch by creating a version of the standard Service Replies prompt templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with the Einstein for Service add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101235e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101235e66 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101235e66 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101235e66 ">To create and manage retrievers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101235e66 ">Data Cloud permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101235e66 ">To run prompts with Einstein Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101235e66 ">Data Cloud User permission set</td>

          </tr>
        </tbody>
      </table>

For Grounded Service Replies template types, the LLM also incorporates information from knowledge articles or uploaded files in the assigned Agentforce Data Library to draft responses. See [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&type=5&language=en_US).

To customize the Draft Service Replies with Grounding we recommend you edit the standard prompt templates and save a new version. In the standard prompt template we’ve added the key pieces of a successful prompt, including instructions for the LLM, data resources, and relevant inputs like the conversation transcripts. You can still add and test your own instructions if you save a new version of the template.

1. From Setup, in the Quick Find box, search for and select **Prompt Builder**. If you have Agentforce Data Library set up and active, under Prompt Templates are two Service Replies prompt templates with the Grounded Service Replies template type:
    
    1. Draft Service Replies with Grounding - Live Chat
    2. Draft Service Replies with Grounding - Messaging Session
    
    ![A table of four active Service Replies prompt templates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/service_replies_prompt_templates.png)
2. To edit the standard prompt template, select it and you're redirected to the Prompt Template Workspace. Click **Save As**. A new version of the prompt template opens in the workspace.
    
    ![The prompt workspace with the Draft Service Replies with Grounding - Messaging Session prompt template open with test inputs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/service_replies_prompt_builder_grounded_messaging_session.png)
    
    For Grounded Service Replies template types, the standard prompt template user instructions also include the task for the LLM, text from the conversation transcripts, and any response limits. In addition it references the Agentforce Data Library assigned to Service Replies for grounding via the dynamic retriever.
3. To test the Draft Service Replies with Grounding prompt templates, you need the conversation transcript, LLM search query, conversation object, and the retriever ID. From the Test Inputs tab, enter the conversation transcript and search for the Messaging Session or Live Chat conversation object. For the LLM search query, you can enter any text or enter the LLM Search Query returned by the Draft Service Replies from Context prompt template.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)
    
    Tip To test a query that is most similar to runtime results, open a Draft Service Replies from Context prompt template. Enter the conversation transcript and conversation object you want to test with the Grounded Service Replies prompt template. Click **Preview** and, in the response copy the output for search\_query. Paste the search\_query output into the LLM Search Query test input for the Grounded Service Replies prompt template.
    
    The retriever is already created and activated in Einstein Studio. To get the retriever ID or name, go to the retriever setup in Einstein Studio.
4. Click **Preview** to see how your changes to the prompt template impact the LLM response. See [Review, Revise, and Repeat: Ensure That a Prompt Template Is Effective.](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_review_revise.htm&type=5&language=en_US)
5. When you’re satisfied with the outputs, click **Activate**.
    
    If there are multiple available templates, Service Replies uses the most recently modified active template version when recommending responses to users.