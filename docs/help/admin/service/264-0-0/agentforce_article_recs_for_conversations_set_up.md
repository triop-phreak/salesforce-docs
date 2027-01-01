---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67742b1fb5c092c0e57346a9df0c398e50778e15f4aab76a6ec0221d0975b65f
title: Set Up Agentforce Article Recommendations for Conversations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/agentforce_article_recs_for_conversations_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.agentforce_article_recs_for_conversations_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf94d5d322cc47b80e1d73a243e59d2d553250cd9608c400ab0b896f7bc7a958
description: Help your service reps address customer voice conversations and messaging by suggesting relevant knowledge articles based on the conversation’s messages or utterances.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Agentforce Article Recommendations for Conversations

Help your service reps address customer voice conversations and messaging by suggesting relevant knowledge articles based on the conversation’s messages or utterances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Service Cloud Agentforce 1 Edition, Agentforce 1 Edition, and Agentforce for X add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105534e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105534e56 ">To set up Agentforce Article Recommendations for Conversations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105534e56 ">
              <p>Customize Application AND</p>
              <p>Data Cloud Admin permission set AND</p>
              <p style="margin-bottom:0;">Salesforce Knowledge enabled</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105534e56 ">To use Agentforce Article Recommendations for Conversations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105534e56 ">
              <p>Data Cloud User permission set AND</p>
              <p>Use Agentforce Article Recommendations for Conversations permission set AND</p>
              <p>Prompt Template User permission set AND</p>
              <p style="margin-bottom:0;">Knowledge Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Provision the Article Recommendations For Conversations on Data Cloud permission set license from Setup, under Company Information. The Use Agentforce Article Recommendations for Conversations permission set only appears after you provision this license. Provision and configure Data 360, with knowledge articles synced.

1. In Setup, enter and select Article Recommendations.
2. Under the Agentforce Article Recommendations for Conversations header, turn on Data 360. Using Agentforce Article Recommendations for Conversations requires an active Data360 instance.
3. Activate Agentforce Article Recommendations for Conversations by flipping the toggle.
4. To get service reps to see suggestions manually, flip the Provide Article Recommendations On-Demand toggle.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note Recommendations appear only when Agentforce connects relevant articles for the conversation.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)
    
    Important This feature consumes Flex credits if not on unmetered usage. Generative AI can produce inaccurate or harmful responses. Review output for accuracy and safety. You assume responsibility for how the outcomes of AI are applied to your organization.
5. Select an Agentforce Data Library to ground your article recommendations on, or create a Data Library by clicking **Go To Agentforce Data Library Setup**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note All Agentforce Data Libraries consume Data360 credits.
6. Save your work.