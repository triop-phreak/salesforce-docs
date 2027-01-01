---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56e807370c29081bf23ba633584541d2ab44c24fa9088d9f3934f468b717b4d6
title: Set Up Real-Time Translations for Service Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/email_translation_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.email_translation_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f581251b643f13c77556c6a312967a1c8b4355ac5bc4ed2d18f144663cf09f3
description: Let service reps translate email conversations. A rep can translate an end user’s messages into the rep’s language in the case feed, as well as translate their response into the end user’s language in the email composer before sending.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Real-Time Translations for Service Email

Let service reps translate email conversations. A rep can translate an end user’s messages into the rep’s language in the case feed, as well as translate their response into the end user’s language in the email composer before sending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.customizesupport_email_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce editions and user interfaces that support Email-to-Case.">View supported editions</a>.</td></tr></tbody></table>

## Prepare for Real-Time Translations

Review the following checklist to ensure that you already have these elements in place.

1. [Enable Email-to-Case](https://help.salesforce.com/s/articleView?id=service.setting_up_email-to-case.htm&language=en_US).
2. If your org was created in Winter ‘24 or later, you already have the new Lightning Email Composer. If your org was created before then, [enable it](https://help.salesforce.com/s/articleView?id=release-notes.rn_lightning_emailcomposer_ru.htm&release=248&language=en_US).
3. [Enable html email](https://help.salesforce.com/s/articleView?id=service.customizesupport_email_to_case_settings.htm&language=en_US).
4. [Enable the on-demand service](https://help.salesforce.com/s/articleView?id=service.customizesupport_enabling_email_to_case.htm&language=en_US).
5. Add a routing address.
6. Enable Einstein setup.

## Prepare your Users for Real-Time Translations

Give your service reps permission to translate emails.

1. Give your service reps the Real-Time Translations for Service Email permission set license.
2. Give your service reps the Real-Time Translations for Service Email permission set.
3. Give your service reps the Translate Service Emails app permission.

## Set Up Real-Time Translations

Turn on Real-Time Translations for Service Email and optionally upload a custom terminology file.

1. In Setup, in the Quick Find box, enter Real-Time Translations, and select **Real-Time Translations**.
2. Turn on **Translate Service Email**.
3. Optionally, in the Custom Terminology section, upload a .csv, .tsx, or .tmx file with language-specific translations of any custom terms for up to 10 languages. For example, if your company name should always be Ursa Major Solar regardless of the conversation language, include it in the file. See Format Your Custom Terminology File below for more details.