---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85ef1326141c3738eb8f2f6c6ad9b06d7431d95335587048b72e0df876502c52
title: Translate Metadata Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/entering_translated_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2b5f2279ee4145a978d2285acbbe5d7011b5b3f7af6dc26ec6a819e48b43d53
description: Create and update metadata translations for customizations you make to your Salesforce organization, such as custom picklist values and custom field labels.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Translate Metadata Labels

Create and update metadata translations for customizations you make to your Salesforce organization, such as custom picklist values and custom field labels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151948e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151948e72 ">To translate terms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151948e72 ">
              <p>View Setup and Configuration </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Be designated as a
                translator</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Entering translations through Translation Workbench has limitations, so note the following.

- Use the rename tabs and labels interface for standard object translation. Standard objects and custom object names aren’t available in Translation Workbench.
- Manage data translations through the Translation tab within Product or through the Export and Import options in Translation Workbench. Only metadata translations are available for translation via the Translate Setup page.

Before translating metadata labels, you must select languages for your org, enable Translation Workbench, and add translated languages and translators.

1. From Setup, in the Quick Find box, enter Translate, and then select **Translate**.
2. Select the Language you're translating into.
3. Select a Setup Component. See Metadata Available for Translation for a list of translatable components.
4. Depending on the setup component, select the next options.
    
    The aspect is a part of the setup component that you can translate. For example:For global value sets and picklist values, you can translate inactive values by selecting **Show Inactive Values**.
    
    - Workflow tasks have an object (for example, Account or Contact) and aspect (Subject or Comment).
    - Custom Report Types have a custom report type entity (Custom Report Type, Custom Report Type Column, or Custom Report Type Layout Section) and aspect (field label or description).
    - Flows have a flow type (Flow and Autolaunched Flow), a flow name, and a flow component (Definition, Version, Screen Info, Screen Field, and Choice). Flow components can have a flow version, screen, or aspect.
5. To enter new values, double-click in the translation column. You can press Tab to advance to the next editable field or Shift+Tab to go to the previous editable field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The Out of Date column indicates the possibility that the label needs translating because the primary label has been updated. When editing a button or link label, you see the Button or Link Name column, which is used to refer to the component when using SOAP API.
6. Click **Save**.

If a customized component doesn’t have a translated value, the component uses the org’s default language. When you deactivate a language, all translations for that language are still available in Translation Workbench. However, users with that language selected see the org’s default language values.

#### See Also

- [Select Languages for Your Org](https://help.salesforce.com/s/articleView?id=xcloud.admin_select_languages_for_your_org.htm&type=5&language=en_US)
- [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&release=264.0.0&type=5 "Use Translation Workbench to maintain translated values for metadata and data labels in your Salesforce org. Specify languages for translation and assign translators for each language. Manage translated values for any Salesforce supported language. Translators can maintain translations directly through the workbench, or you can export translation files for bulk translation imports.")
- [Rename Object, Tab, and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename.htm&release=264.0.0&type=5 "You can change the name of almost any object, field, or tab in Salesforce. This simple adjustment lets you continue using the terminology your users already know and helps them transition to using Salesforce. However, Salesforce Help and most pages in Setup always display the original names for standard objects, fields, and tabs.")
- [Metadata Available for Translation](https://help.salesforce.com/s/articleView?id=platform.translatable_customizations.htm&release=264.0.0&type=5 "You can translate metadata labels only for certain Salesforce Setup components.")