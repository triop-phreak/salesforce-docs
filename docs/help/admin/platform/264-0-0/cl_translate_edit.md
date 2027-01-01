---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a898e5d5fb5cb29f5dcaff21b01760c390962927b24fb029d24cd610ae754d8
title: Translate Custom Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/cl_translate_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.cl_translate_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c196da9d65eb3fe640544e1094336a8d618fcdecdd21139e1e9519d5c7cfae1b
description: Translations for custom labels determine what text to display for the label’s value when a user’s default language is the translation language.
products:
  - Salesforce Platform
release: "264"
---
# Translate Custom Labels

Translations for custom labels determine what text to display for the label’s value when a user’s default language is the translation language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9161e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9161e75 ">Create, edit, or delete custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9161e75 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9161e75 ">Create or override a translation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9161e75 ">
              <p>Manage Translation </p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Setup and Configuration and be designated
                as a translator</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note You can’t delete custom labels installed as part of a managed package, or that are referenced by Apex or a Visualforce page. You can only override the existing translations.

To translate custom labels from Translation Workbench, visit [Translate Metadata Labels](https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms.htm&language=en_US) in Salesforce Help.

To translate custom labels from Setup, take these steps.

1. From Setup, in the Quick Find box, enter Custom Labels, then select **Custom Labels**.
2. Select the name of the custom label to open.
3. In the Translations related list, click **New** to enter a new translation or **Edit** next to the language to change a translation.
4. Select the Language you are translating into.
5. In the Translation Text field, enter the translated value. This text overrides the value specified in the label's Value field when a user's default language is the translation language.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note When you package an app that uses custom labels with translations, include the translations by explicitly packaging the desired languages.

#### See Also

- [Create and Edit Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_edit.htm&release=264.0.0&type=5 "Create custom labels that can be referenced from Apex classes, Visualforce pages, Lightning pages, or Lightning components to make an app multilingual.")
- [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&release=264.0.0&type=5 "Custom labels enable developers to create multilingual applications by automatically presenting information (for example, help text or error messages) in a user’s native language. Custom labels are custom text values that can be accessed from Apex classes, Visualforce pages, Lightning pages, or Lightning components. The values can be translated into any language Salesforce supports.")