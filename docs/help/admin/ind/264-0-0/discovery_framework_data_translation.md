---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a5237bbf9dfacd580a39e2b294afdf77ba26bc5a15b1252e98a978b9c7d6811
title: Discovery Framework Data Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_data_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_data_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6a32c3d90ba159099d29fe79e771623dc8eca2ff5b7b5d66a9a111056b155c
description: Simplify multilingual form management by storing assessment questions and responses in multiple languages. The Entity Data Translation (EDT) framework handles question versions, while custom labels manage static UI elements, so forms automatically display in the user's locale.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Discovery Framework Data Translation

Simplify multilingual form management by storing assessment questions and responses in multiple languages. The Entity Data Translation (EDT) framework handles question versions, while custom labels manage static UI elements, so forms automatically display in the user's locale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

At run time, the UI displays the questionnaire in the user's language. After users submit responses, the question type determines how the data is stored and displayed.

- Free-text responses (such as Text, Text Area, and Number types) are stored exactly as entered in the submission language. If another user views the submitted responses, they aren't translated into the viewer's language.
- Picklist, Multiselect, Radio, and Select responses are stored as predefined values. If an admin provides translations for these values, the translated options appear to the user during the assessment. After submission, the stored values reflect the selection at the time of submission.

To view submitted assessment questions and responses in a translated language, use the Assessment Responses Summary API. The Summary API translates question labels and predefined option values based on the `AssessmentLanguage` field on the Assessment record, which captures the language used for submission.

- The Summary API translates question labels based on the assessment language.
- The API translates Picklist, Multiselect, Radio, and Select option values if translations are available in Salesforce.
- Free-text response values remain as entered because the API doesn't translate them.

If you don't use the Summary API, submitted responses aren't translated and appear in the submission language.

- **[Turn On Multi-Language Data Translation for Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_turn_on_multi_language_data_translation.htm&release=264.0.0&type=5)**  
    Automatically display forms in a user's locale by storing assessment questions and responses in multiple languages. This setup simplifies multilingual form management for global users.
- **[Set Up Data Translations for Discovery Framework Omniscripts](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_set_up_data_translations_omniscripts.htm&release=264.0.0&type=5)**  
    Translate all Omniscript element data fields and Assessment Question Version records. You can translate your data into multiple languages to provide a localized experience to your assessment users.