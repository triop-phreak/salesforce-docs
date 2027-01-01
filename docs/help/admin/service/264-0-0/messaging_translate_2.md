---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8efaefa3b2f4a87ef7875bc1de2b212505c92294ec41a09a9c8e07b7a5b6e47e
title: Set Up Real-Time Translations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_translate_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_translate_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c11136b69091dbcc4eaa6a308773457106537cb34c15d3f410ad0555703c2cae
description: Allow service reps and customers to communicate in different languages. When an end user messages your business, Real-Time Translations converts the message into the service rep’s preferred language. The rep can type their response in their own preferred language, and have it translated to the end user’s language before sending. Supervisors can also use Real-Time Translations when monitoring active conversations.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Real-Time Translations

Allow service reps and customers to communicate in different languages. When an end user messages your business, Real-Time Translations converts the message into the service rep’s preferred language. The rep can type their response in their own preferred language, and have it translated to the end user’s language before sending. Supervisors can also use Real-Time Translations when monitoring active conversations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="messaging_translate_2__image_lkc_rgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="messaging_translate_2__image_lkc_rgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat, Enhanced WhatsApp, Enhanced Facebook
              Messenger, Enhanced SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring Your
              Own Channel</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Facebook Messenger and Standard SMS channels</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104997e96">User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d104997e96 ">To view and send translated messages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104997e96 ">
              <p>Real-Time Translations permission set license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Translate Enhanced Conversations</p>
            </td>

          </tr>
        </tbody>
      </table>

## Prepare your Org for Real-Time Translations

Add the Agentforce for Service SKU.

## Prepare your Users for Real-Time Translations

Add and configure permissions for a successful translation experience.

1. In Setup, enter **Users** in the Quick Find box and select Users.
2. Click on a user record.
3. Under Permission Set License Assignments, find and select **Real-Time Translations**.
4. Add the Translate Enhanced Conversations app permission to a new or existing permission set.
5. Assign the permission set to your user.
6. Repeat these steps for each user who’ll use translations.

## Set Up Real-Time Translations

Turn on, customize, and test Real-Time Translations

1. In Setup, enter Real-Time Translations in the Quick Find box and select **Real-Time Translations**.
2. Turn on Real-Time Translations for Enhanced Chat and Enhanced Messaging.
3. Optionally, in the Custom Terminology section, upload a .csv, .tsx, or .tmx file with language-specific translations of any custom terms for up to 10 languages. For example, if your company name should always be Ursa Major Solar regardless of the conversation language, include it in the file. See Format Your Custom Terminology File below for more details.
4. To test the feature, select a language to translate from and another to translate to. Then enter a message into the Text field.
5. To be transparent, let customers know that reps might use a machine translation tool when chatting with them. You can do this by customizing the Start Conversation auto-response (all channels) or your chat window header or Terms and Conditions (Enhanced Chat only).

## Format Your Custom Terminology File

Configure how your brand's terminology appears in your supported languages. Then upload it as a .csv, or .tsx file. Custom terminology is multi-directional, meaning that both service reps and end users see the terms that you provide. Review best practices and limitations for uploading a custom terminology file.

#### See Also

- [_Salesforce Help:_ Translate a Messaging Conversation](https://help.salesforce.com/s/articleView?id=service.service_rep_translate.htm&release=264.0.0&type=5 "Real-Time Translations lets service reps and customers communicate in their preferred language.")