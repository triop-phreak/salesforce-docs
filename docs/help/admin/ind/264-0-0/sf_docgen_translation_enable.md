---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0ed600a3993d8774418480fa28325da6e6e3fc1a0176de016ab32ed2ff3ba1e
title: Turn on Localization for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_translation_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_translation_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa0db8e7defdcfdf75da79fff8ea35c5952e0b52dfdc5360a7c7889112183d9f
description: Configure localization settings to generate documents with translated content and locale-specific formatting. Control localization at the document generation request level and refine behavior at the field level.
products:
  - Salesforce Document Generation
release: "264"
---
# Turn on Localization for Document Generation

Configure localization settings to generate documents with translated content and locale-specific formatting. Control localization at the document generation request level and refine behavior at the field level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20383e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20383e73 ">To configure localization for document generation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20383e73 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Use Context Service as the token mapping type.

1. Set up translation for localization.
    1. [Enable data translation](https://help.salesforce.com/s/articleView?id=platform.ls_enable_data_translation.htm&type=5&language=en_US).
    2. [Enable translation workbench](https://help.salesforce.com/s/articleView?id=platform.ls_enable_translation_workbench.htm&type=5&language=en_US).
    3. [Add translation languages and translators](https://help.salesforce.com/s/articleView?id=platform.ls_add_translation_language_and_translators.htm&type=5&language=en_US).
    4. [Add the translations tab to an Object](https://help.salesforce.com/s/articleView?id=platform.ls_add_translations_tab.htm&type=5&language=en_US).
2. Configure the translations tab to translate your data.
    1. Open the record you want to translate.
    2. Click the **Translations** tab, and then click **Add Translations**.
    3. Select a language.
    4. Enter the translated values for the supported fields.
    5. Save your changes.
3. To turn on localization for contract flows.
    1. From Setup, in the Quick Find box, enter Contract Type Config, and then select **Contract Type Config**.
    2. Set the LocalizedEnabled field to Yes.
    3. Save your changes.
4. To control field-level localization.
    1. Open a context definition.
    2. Select the field that you want to configure.
    3. Select **Keep Localization** to use translated values for the field, or clear it to use the original org value.
    4. Save your changes.
5. To turn on localization for direct document generation.
    1. Create or update the Document Generation Process record.
    2. Set the Localized Enabled field to true in the request.
    3. Run document generation.
6. To turn on localization in Omniscript.
    1. In the document generation step, add an element value to SetGenerationServiceInputParams.
    2. Enter IsLocalizationEnabled as the parameter name and True as the value.
        
        This parameter isn’t available in the UI. Configure it in the request.