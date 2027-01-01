---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c4b0ef2fbbf19c35784ea022edf050384622a9fc55822b75ce60810d288db20
title: Enable Salesforce Knowledge in Financial Services Client Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fsc_portal_enable_salesforce_knowledge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fsc_portal_enable_salesforce_knowledge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd7da85430a39255e44e8b34fefc5bc7c6eca340e1bbcfbccb10e3252f93bb89
description: Enable Salesforce Knowledge to quickly get articles to your customers and agents in your Experience Cloud portal. Knowledge articles provide accurate information to customers when and where they need it.
products:
  - Financial Services
release: "264"
---
# Enable Salesforce Knowledge in Financial Services Client Portal

Enable Salesforce Knowledge to quickly get articles to your customers and agents in your Experience Cloud portal. Knowledge articles provide accurate information to customers when and where they need it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229320e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229320e57 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229320e57 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To use your knowledge base in the Experience Cloud portal, enable lightning knowledge. See [Enable Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_enable.htm&type=5&language=en_US).
2. To give your knowledge agents access to articles in Lightning Knowledge, specify which agents in your company are Salesforce Knowledge users and can create, edit, archive, and delete articles. See [Provide access to Lightning Knowledge Users](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users_lex.htm&type=5&language=en_US).
3. Specify a support email address. After you add that email, any email sent to that address generates a case in Salesforce. See[Optimize Setup with the Service Setup Assistant](https://help.salesforce.com/s/articleView?id=service.console_lex_service_setup.htm&type=5&language=en_US).
4. Add knowledge authors who contribute knowledge articles for your Experience Cloud portal.
    1. In the Service Setup Assistant, click **View All** and select **Knowledge Setup**.
    2. Click **Start**.
    3. Select the names of the users whom you want as knowledge authors and click **Next**.
    4. Click **Finish**.
5. Create knowledge articles to be made available in your Experience Cloud portal.
    1. From the App Launcher, find and select **Knowledge**.
    2. Click **New**.
    3. Enter a title for the article. Click in the **URL Name** field to generate the URL Name from the title.
    4. Enter a question and an answer for the article.
    5. Under Properties, select **Visible to Customer**.
    6. Save your changes.
    7. Repeat these steps to create more articles.
    8. Publish the knowledge articles.
6. Enable Topics for Objects so that users can add topics to records of that object type on the record detail page.
    1. From Setup, in the Quick Find box, enter Topics for Objects, and then click **Topics for Objects**.
    2. Enable topics for Knowledge and select the **Answer**, **Assignment Note**, **Question**, **Title**, and **Summary** fields.
    3. Save your changes.
7. Update the community user profile to give users read permissions.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Edit the cloned community profile.
    3. Under Knowledge Base Permissions, enable **Read** and **View All Records** access.
    4. Save your changes.
8. Add knowledge to your Experience Cloud portal using topics.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Next to your Experience Cloud portal, click **Workspaces**.
    3. Select the **Content Management** tile.
    4. Set up content topics.
        
        Content topics organize your original content around common themes for your Experience Cloud portal. See [Set Up Content Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_content.htm&type=5&language=en_US).
    5. Set up navigational topics.
        
        Structure your portal’s content and help your users find what they need with navigational topics. See [Set Up Navigational Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_navigational.htm&type=5&language=en_US).
    6. Set up featured topics.
        
        Featured topics highlight current, popular conversations in your community portal. See [Set Up Featured Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_featured.htm&type=5&language=en_US).
    7. Assign topics to articles.
        
        Easily add multiple topics of any type to specific articles. See [Add Topics to Articles or Remove Them](https://help.salesforce.com/s/articleView?id=experience.networks_topics_articles.htm&type=5&language=en_US).