---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f64b92c164f8a0dc84200aa248ce8a22227dd817d330ed78ea697ce610b93810
title: Service Replies for Chat in the Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reply_recs_generative_ai_use_service_replies.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reply_recs_generative_ai_use_service_replies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90911a5a5b6f8aeb7232edab51566790b7a0edea6d8552a0eda3a7bfbbb700d8
description: See how replies appear in the console.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Replies for Chat in the Console

See how replies appear in the console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To view replies, service reps need the Service Replies User permission set. See [Give Agents Access](https://help.salesforce.com/s/articleView?id=service.reply_recs_generative_ai_give_agents_access.htm&type=5&language=en_US).

Replies appear in the Einstein Replies component of the Chat and Messaging tab in the Lightning Service Console. Replies are shown depending on the default state set by your Salesforce admin. If replies are paused by default, click **Resume** and Einstein quickly catches up on the conversation and begins drafting new replies.

![The Einstein Replies component with the Resume button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/service_replies_console_resume.png)

Or, if replies are shown by default, Einstein recommends replies when your customer sends the first message in a chat or messaging session. Recommendations are refreshed each time the customer sends a message.

![The service console with Einstein Replies suggesting a reply](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/rr_service_replies_console.png)

- To send a reply directly to a customer, click **Post**.
- To modify the reply, click **Edit**, make your changes, and then click **Post**.
- ![The feedback component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/rr_feedback.png)
    
    You can reject replies and give feedback. To enter your own feedback, click **Other**. When you're finished with your feedback selections, click **Submit**.

![The linked knowledge article open from the replies component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/rr_knowledge_linking.png)

- To see whether replies come from a conversation context or they’re grounded in a data library, check next to each reply. Chat replies grounded in your knowledge base are shown first.
- To see the article Einstein used as a source for the reply, click **Knowledge**. From the article view, service reps can see the knowledge article record, edit the article and publish updates, and copy a link to the article.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note Service reps can see replies grounded in knowledge only if an active data library is assigned to Service Replies. See [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Users outside of the US can sometimes experience delays.

## Languages

Service Replies for Chat is available in English, Danish, Dutch, Finnish, French, German, Hebrew, Italian, Japanese, Korean, Norwegian, Portuguese (Brazilian), Portuguese (Portugal), Russian, Spanish (Mexico), Spanish (Spain), Swedish, and Thai.

To use grounded replies in multiple languages, you, need at least 1 knowledge article in the language that you want to use. For replies based on the conversation context, Einstein detects the language and drafts replies accordingly. So, if you start a conversation in Spanish, Einstein drafts and recommends replies to you in Spanish. Only customer’s messages longer than 20 characters for can be reliably used language detection. Replies are drafted in the [user locale’s language](https://help.salesforce.com/s/articleView?id=xcloud.admin_language_locale_currency.htm&type=5&language=en_US) if Einstein can't detect the language.

You can also translate a customer's message with Einstein. Click the **Translate** link that appears next to the customer message in the Service Console.

## Customize the Einstein Replies Component

To customize the Einstein Replies component, in the Lightning App Builder, open the Chat and Messaging pages. Then, update the settings for each layout. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).