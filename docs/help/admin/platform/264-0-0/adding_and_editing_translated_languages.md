---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6d2e19efe5bf3e1f1e07ed5cae82a35f7f44087fe0e06343516ac77ca7a8673
title: Add Translated Languages and Translators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/adding_and_editing_translated_languages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.adding_and_editing_translated_languages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ded32d4ae65fe60949fc5e6cfb4db047f06896469fa7d830166efa12bfa1440
description: Add languages for translation, assign translators for each language, and activate or deactivate a language’s translations.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add Translated Languages and Translators

Add languages for translation, assign translators for each language, and activate or deactivate a language’s translations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108909e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108909e72 ">To add or edit languages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108909e72 ">Manage Translation</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108909e72 ">To assign translators:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108909e72 ">Manage Translation</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The Manage Translation permission is enabled by default in the System Administrator profile.

Before adding a language for translation, you must select languages for your org and enable Translation Workbench.

1. From Setup, in the Quick Find box, enter Translation Language Settings, and then select **Translation Language Settings**.
2. To activate a new language, click **Add**. Or to change an existing supported language, click **Edit**.
3. If adding a language, choose a language.
4. To make the entered translations available to your users, select Active. Users can change their personal language anytime, regardless of whether it's active in the Translation Workbench. Selecting Active makes the translations available to the users in that language.
    
    We recommend that you don't make a language active until the translators have translated all values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Inactive status controls only what users see: it doesn't affect exports or imports. Inactive languages are still included in exported translation files and remain available for translators to work on.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note If you installed a managed package that includes translations, those translated values appear to users regardless of whether the language is active on the Translation Language Settings Setup page. To override metadata translations delivered by a managed package for custom objects, see Override Translations in Second-Generation Managed Packages and Unlocked Packages.
5. To assign translators for this language, select them from the Available List, and click **Add**. If you don't see the member that you want to add, enter keywords in the search box, and click **Find**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)
    
    Important Ensure that all translators have the View Setup and Configuration permission so that they can begin translating. Users can only translate languages that they're assigned to.
6. Save your changes.

#### See Also

- [Select Languages for Your Org](https://help.salesforce.com/s/articleView?id=xcloud.admin_select_languages_for_your_org.htm&type=5&language=en_US)
- [Enable or Disable Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&release=264.0.0&type=5 "Translation Workbench allows you to specify languages for translation, assign translators, and manage your translations through the workbench or bulk translation.")
- [Override Translations in Second-Generation Managed Packages and Unlocked Packages](https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms_in_packages.htm&release=264.0.0&type=5 "You can override metadata translations for custom objects in namespaced unlocked packages and second-generation managed packages. For example, override the label on a custom field or workflow task.")