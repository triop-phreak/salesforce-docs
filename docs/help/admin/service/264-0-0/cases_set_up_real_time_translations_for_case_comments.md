---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b0b1e504ff62e0d668c28630d7071878b5cd3e49929cbc9a716cc78f3e541f3
title: Set Up Real-Time Translations for Case Comments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_set_up_real_time_translations_for_case_comments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_set_up_real_time_translations_for_case_comments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd9bf7b366e13f55be66161f2fa432df71fd25a4292ef6bdc89c3dfa94750744
description: Give service reps the ability to translate case comments. A rep can translate an end user’s case comment into the rep’s language in the case feed, as well as translate their response into the end user’s language in the case comment composer before replying to the comment.
products:
  - Service Cloud
release: "264"
---
# Set Up Real-Time Translations for Case Comments

Give service reps the ability to translate case comments. A rep can translate an end user’s case comment into the rep’s language in the case feed, as well as translate their response into the end user’s language in the case comment composer before replying to the comment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52972e55">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52972e55 ">To set up cases for Lightning Experience:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52972e55 ">
            <p>Manage Cases</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Prepare your Users for Case Comment Translations

Give your service reps permission to translate case comments.

- Enable the Service Cloud Translations add-on license.
- Enable the org preference for Real-Time translation in Support Settings.
- Give your service reps the Real-Time Translations for Case Comments permission set.

## Translate Case Comments in the Case Feed

To read a case comment in your preferred language, translate it in the case feed.

- On the Cases tab, click a case number to open it in the case feed.
- In **All Updates**, navigate to the case comment you want to translate. Click the dropdown to the right of the comment, and select **Translate**.
- Review the translated version of the comment.

![Translate case comment in case feed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/cases_translate_comments_in_case_feed.png)

## Translate Comments in the Comments Composer

Write a reply to a comment in your preferred language, translate your response in the comment composer into the user’s preferred language and then send it.

- Write the comment in the composer in your preferred language.
- Click the **Translate** button in the toolbar.

![Translate button in the comments composer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/cases_translate_comments_in_case_comment_composer.png)

- In the Translated Text window, select the language you want to translate the comment into from the dropdown. Click **Insert**.
- Make final edits to your response, save the response and send it.

![The translated text in the comment composer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/cases_translate_comment_case_comment_composer_with%20translation.png)