---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c8f8d34bd8324c7163183daf6c5ce32b305dea3d94ee38eb3ab6f672d5080fe
title: Add or Remove a Secondary Bot Language
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_language_secondary.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_language_secondary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a45134c982cde8bd7353f208de95c7754223de317520bdf6abc6bed16d8029dc
description: Create secondary languages to your existing bots.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Add or Remove a Secondary Bot Language

Create secondary languages to your existing bots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110525e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110525e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110525e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

- To add a secondary language to an Einstein Bot, it needs a primary language set. Before a language appears as an available secondary language for a bot, the language must be enabled in Language Settings and activated in Translation Workbench.
- To test a single-language bot with secondary languages, we recommend that you clone the bot first before adding secondary languages. Read more at [Clone a Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_clone.htm&release=264.0.0&type=5 "Admins can clone a bot quickly to help with development, or they can create a similar bot for a different use case.").
- Einstein Bots only supports languages listed at [Define Languages for your Einstein Bot](https://help.salesforce.com/s/articleView?id=service.bots_service_language_define.htm&release=264.0.0&type=5 "Your global customers expect your bots to understand their native language. To know what your customers are saying, your bots must know how a language works. Bots use natural language understanding (NLU) and named entity recognition (NER) to understand language and local details such as dates, currency, or number formatting. Einstein Bots that use a specific language can better understand the customer and route them to the correct dialog."). To get access to all of the languages Einstein Bots supports, review [Salesforce supported languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US). Where necessary, [enable end-user and platform-only languages](https://help.salesforce.com/s/articleView?id=xcloud.admin_select_languages_for_your_org.htm&type=5&language=en_US) on the Language Settings page in Setup. Language support varies by intent model.
- Translation Workbench Prerequisites
    - Einstein Bots uses Translation Workbench to store translations. Turn on Translation Workbench, set up secondary languages, and define translator users in Translation Workbench before moving to the Bot Builder.
    - To edit translations, users require the **Manage Translation** permission or assignment as a translator for a specific language in Translation Workbench. Users without the correct permissions can view but not edit translations in the Bot Builder.
    - Users with permissions to translate dialog text for a specific language can manage translations even with read-only access to the rest of the bot.
    - Einstein Bots supports translations entered manually or through import and export. When you import and export translations, the dialog name field must be complete for each dialog and language in order to populate the translated messages inside of the dialog.

1. In the Bot Builder menu, click **Overview**.
2. In Conversation Languages, click **Add**.
3. Select the secondary language from the dropdown, and click **Add**.
    
    ![Add a secondary language to your bot.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_multilang_add.png)

To remove a secondary bot language, click **Remove** from the dropdown next to the language on the Bot Overview page. Removing a secondary language removes it from the bot. Your translated content and utterances reappear if you add the language back.