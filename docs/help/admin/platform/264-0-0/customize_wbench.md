---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf72c3d6e19ab8a59aef9c9912009c009168f71f300dd9779f09d726810367d9
title: Enable or Disable Translation Workbench
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_wbench.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93d2773c94fa351e03e983887e5a634556598f9704989c4f2a54480c1023d8d5
description: Translation Workbench allows you to specify languages for translation, assign translators, and manage your translations through the workbench or bulk translation.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enable or Disable Translation Workbench

Translation Workbench allows you to specify languages for translation, assign translators, and manage your translations through the workbench or bulk translation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permissions">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179960e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179960e75 ">To enable and disable Translation Workbench:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179960e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Translation Language Settings, and then select **Translation Language Settings**.
2. On the welcome page, click **Enable**.

Enabling Translation Workbench makes these changes to your Salesforce org. If a customized component doesn’t have a translated value, the component uses the org’s default language. When you deactivate a language, all translations for that language are still available in Translation Workbench. However, users with that language selected see the org’s default language values.

- The Manage Translation systems permission is available in permission sets.
- You must edit picklist values individually. You can’t mass-edit existing picklist values, but you can still mass-add new values.
- When picklist values are sorted alphabetically, the values are alphabetical by the user's locale.
- Reports have a Filter Language dropdown list in the Filters pane of the report builder. Selecting a language filters on translated strings for any filter criteria that use the starts with, contains, or doesn’t contain operator.
- Import files have a Language dropdown list, and all records and values within the import file must be in the selected language.
- Web-to-Lead and Web-to-Case have a Language dropdown list before you generate the HTML.

To disable Translation Workbench, from Setup, in the Quick Find box, enter Translation Language Settings, and then select **Translation Language Settings**. Click **Disable**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note In a Developer org with a managed package containing translations, Translation Workbench can’t be disabled after it’s enabled.

#### See Also

- [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US)
- [Language, Locale, and Currency Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_language_locale_currency.htm&type=5&language=en_US)
- [Rename Object, Tab, and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename.htm&release=264.0.0&type=5 "You can change the name of almost any object, field, or tab in Salesforce. This simple adjustment lets you continue using the terminology your users already know and helps them transition to using Salesforce. However, Salesforce Help and most pages in Setup always display the original names for standard objects, fields, and tabs.")