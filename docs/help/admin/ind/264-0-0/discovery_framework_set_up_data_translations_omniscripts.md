---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 385a7ae4daa74ec004ff074ec8255c3acf2036137b0d3a1c3b0adc9ba6699fcf
title: Set Up Data Translations for Discovery Framework Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_set_up_data_translations_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_set_up_data_translations_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5fd2769cbf1b91fa918bad1cbead368b0f3e33802a644cf1dd3f604d7a5be03
description: Translate all Omniscript element data fields and Assessment Question Version records. You can translate your data into multiple languages to provide a localized experience to your assessment users.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Data Translations for Discovery Framework Omniscripts

Translate all Omniscript element data fields and Assessment Question Version records. You can translate your data into multiple languages to provide a localized experience to your assessment users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5717e40">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5717e40 ">To edit Discovery Framework Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5717e40 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Select Questions** to create an Assessment Form.
3. Click **Build Omniscript**.
4. In the Setup section, select **Enable Data Translations**.

After you enable data translations in the Omniscript Setup section, the translated values for each supported language are updated directly in the Omniscript Designer UI or the translation editor. The data translation framework stores translated content for Assessment Question Version records and dynamically retrieves it at run time. If the framework doesn't find a translated value, it uses the default question text or label instead.

At run time, the UI displays the questionnaire in the user's language. After users submit responses, answers to free-text question types (such as Text, Text Area, and Number) remain in the submission language, and Salesforce doesn't translate them when another user views them. For Multiselect, Radio, and Select questions, Salesforce translates the predefined option values if translations are available. To view submitted questions and responses in a translated language, use the Assessment Responses Summary API.