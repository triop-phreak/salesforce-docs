---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eab2829c3681cefd11692a8cf1e23bcd555b2a130a28a90c881c298c532a0c6
title: Multi-Language Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reply_recs_multi_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reply_recs_multi_language.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 078eff894c1b8e578976ea1c865e9080c5f4c87a4794cc2ca4c95f24c2247371
description: "With Einstein Reply Recommendations, you can show service reps common replies in 16 languages during chat and messaging sessions: Arabic, Chinese-simplified, Chinese-traditional, Dutch, English, French, German, Italian, Japanese, Korean, Polish, Portuguese, Russian, Spanish, Thai, and Turkish."
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Multi-Language Support

With Einstein Reply Recommendations, you can show service reps common replies in 16 languages during chat and messaging sessions: Arabic, Chinese-simplified, Chinese-traditional, Dutch, English, French, German, Italian, Japanese, Korean, Polish, Portuguese, Russian, Spanish, Thai, and Turkish.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78596e56">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78596e56 ">To build the Einstein Reply Recommendations model:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78596e56 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## View and Enable Your Available Languages

Follow the steps in [Set Up Reply Recommendations](https://help.salesforce.com/s/articleView?id=service.reply_rec_set_up.htm&type=5&language=en_US) for Enable Reply Recommendations and Build Your Recommendation Model. Replies are based on a model that Einstein generates by analyzing your closed chat transcripts. Einstein requires at least 1,000 closed chat transcripts per language to deliver replies in that language. If you have insufficient closed chats in all languages or if the chats are too short, you’re alerted when you try to build the model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note If you already have a Reply Recommendations model, you must upgrade to the [Hyperforce platform](https://www.salesforce.com/products/platform/hyperforce/). Upgrades will take place on a rolling basis starting June ‘22. During the upgrade Einstein trains and activates a new Reply Recommendations model without any downtime or interruption to service rep experience, and everything works as usual. Along with the retrained model, you receive a new batch of reply templates to review, polish, and publish.

All languages detected by Einstein are listed in the Languages section of the setup page.

![List of detected languages, number transcripts, model readiness and model status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/reply_recs_multi_languages.png)

The Languages section shows the languages detected (1), the number of transcripts detected in that language (2), whether the model is ready to activate (3), and the model status (4).

To activate a model, select **Disabled/Enabled**. Then follow these steps to [review and publish your replies](https://help.salesforce.com/s/articleView?id=service.reply_rec_publish.htm&type=5&language=en_US).