---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e19dbb20e72c0ad79cdcf30832af5e24c66de73d3bc45a748852dd491b3c72b
title: Configure Summary and Dynamic Q&A for Knowledge Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fsc_portal_smry_qna.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fsc_portal_smry_qna.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28131695b1d718a95338572c7a3b5e6979905bcacd58f55d862e6d35ac634395
description: Set up the Knowledge Article Summary component to show AI-generated summaries of financial knowledge articles and configure the Dynamic Q&A component for your users to view and interact with frequently asked questions about the articles on the Financial Services Client Portal.
products:
  - Financial Services
release: "264"
---
# Configure Summary and Dynamic Q&A for Knowledge Articles

Set up the Knowledge Article Summary component to show AI-generated summaries of financial knowledge articles and configure the Dynamic Q&A component for your users to view and interact with frequently asked questions about the articles on the Financial Services Client Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153947e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">
              <p>Prompt Template Manager permission set</p>
              <ul>
                <li>
                  <p>Manage Prompt Templates</p>
                </li>

                <li>
                  <p>Execute Prompt Templates</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">To create and manage Agentforce Service agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">Manage Agentforce Service Agents permission set AND Manage AI Agents To let the agent
              user securely access data and perform actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&amp;language=en_US" target="_blank">Best Practices for Agent User Permissions</a>.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">To enable digital experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153947e71 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To use your knowledge base in the Experience Cloud portal, enable lightning knowledge. See [Enable Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_enable.htm&language=en_US).
2. To give your knowledge agents access to articles in Lightning Knowledge, specify which agents in your company are Salesforce Knowledge users and can create, edit, archive, and delete articles. See [Provide access to Lightning Knowledge Users](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users_lex.htm&language=en_US).
3. To provide user access to Knowledge, enable the Knowledge User checkbox for a user.
    1. From Setup, in the Quick Find box, enter Users, and then click **Users**.
    2. Click **Edit** for the user record you want to enable Knowledge access.
    3. Enable the **Knowledge User** checkbox.
    4. Save your changes.
4. [Turn on Service AI Grounding](https://help.salesforce.com/s/articleView?id=service.einstein_generative_ai_enable_grounding.htm&language=en_US) to add context and personalization to AI- drafted responses.
5. Create knowledge articles to be made available in your Financial Services Client portal.
    1. From the App Launcher, find and select **Knowledge**.
    2. Click **New**.
    3. Enter a title for the article. Click in the **URL Name** field to generate the URL Name from the title.
    4. Enter a question and an answer for the article.
    5. Under Properties, select **Visible in Public Knowledge Base**.
    6. Save your changes.
    7. Repeat these steps to create more articles.
    8. Publish the knowledge articles.
6. [Turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US) and assign users the appropriate permission set to use Prompt Builder.
7. Enable Topics for Objects so that users can add topics to records of that object type on the record detail page.
    1. From Setup, in the Quick Find box, enter Topics for Objects, and then click **Topics for Objects**.
    2. Enable topics for Knowledge and select the relevant fields.
    3. Save your changes.
8. [Create an Experience site using the Financial Services Client Portal template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_financial_services_client_portal.htm&language=en_US) to give your customers access to the self-service capabilities.
9. Add knowledge to your Experience Cloud portal using topics.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Next to your Experience Cloud portal, click **Workspaces**.
    3. Select the **Content Management** tile.
    4. Set up content topics.
        
        Content topics organize your original content around common themes for your Experience Cloud portal. See [Set Up Content Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_content.htm&type=5&language=en_US).
    5. Set up featured topics.
        
        Featured topics highlight current, popular conversations in your community portal. See [Set Up Featured Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_featured.htm&type=5&language=en_US).
    6. Assign topics to articles.
        
        Easily add multiple topics of any type to specific articles. See [Add Topics to Articles or Remove Them](https://help.salesforce.com/s/articleView?id=experience.networks_topics_articles.htm&type=5&language=en_US).