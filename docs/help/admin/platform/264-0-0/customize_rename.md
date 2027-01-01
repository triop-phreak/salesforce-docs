---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f57b60a720dd536e2acba04c2aea6a16ecb9730cd8cb61afa7b5fda26bdf460
title: Rename Object, Tab, and Field Labels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_rename.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_rename.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8cbfb587ee654607905ccb560858dca378d6af39b5cb48b6afed32edfca3152
description: You can change the name of almost any object, field, or tab in Salesforce. This simple adjustment lets you continue using the terminology your users already know and helps them transition to using Salesforce. However, Salesforce Help and most pages in Setup always display the original names for standard objects, fields, and tabs.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Rename Object, Tab, and Field Labels

You can change the name of almost any object, field, or tab in Salesforce. This simple adjustment lets you continue using the terminology your users already know and helps them transition to using Salesforce. However, Salesforce Help and most pages in Setup always display the original names for standard objects, fields, and tabs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197214e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197214e79 ">To rename a tab and field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197214e79 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Manage Translation</p>
              <p>OR</p>
              <p>If you’re
                designated as a translator, you need:</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197214e79 ">To reset renamed tabs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197214e79 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Manage Translation</p>
              <p>OR</p>
              <p>If you’re
                designated as a translator, you need:</p>
              <p style="margin-bottom:0;">View Setup and Configuration </p>
            </td>

          </tr>
        </tbody>
      </table>

Before renaming tabs, objects, fields, and other related labels, review the [implementation tips](https://help.salesforce.com/s/articleView?id=platform.customize_rename_considerations.htm&release=264.0.0&type=5 "Before renaming standard and custom tabs and fields, learn how those changes affect your users.") for administrators.

For example, you can change the name label for the “Accounts” object and related “Accounts” tab to “Companies”, and change the field “Account Name” to “Company Name.” When you rename an object, tab, or field, the new name appears on all pages the user sees, in Salesforce for Outlook, and in Connect Offline.

If you use person accounts in your Salesforce org, see [Renaming Person Account Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename_person_accounts.htm&release=264.0.0&type=5 "If your org uses person accounts, you can rename three standard fields.").

1. From Setup, enter Rename Tabs and Labels in the Quick Find box, then select **Rename Tabs and Labels**.
2. Select your default language from the Select Language dropdown list at the top of the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note In Hebrew, we recommend keeping tab renaming to a minimum because variable gender in verbs isn’t supported and verbs can lose gender agreement.
3. Click **Edit** next to the tab you want to rename. Click **Reset** to revert to a tab’s original name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note You can’t reset custom object tab names.
4. Enter the singular and plural forms of the new tab name. Also, if applicable for the language, select **Starts with a vowel sound** for labels that start with a vowel to ensure that Salesforce uses the proper article (such as “a” or “an”). Then click **Next**.
    
    When you rename a tab or an object, you can’t use the name of another standard tab, custom object, external object, or custom tab. When you rename an object, a field, or a tab, you can’t use these characters: `#`, `$`, `%`, `;`, `<`, `=`, `>`, `[`, `]`, `^`, `` ` ``, `|`, and `~`.
5. Enter your labels for the standard field labels and other user interface elements. Be sure to enter both a singular and plural form for each label that requires it. Select **Starts with a vowel sound** for labels that start with a vowel.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Some standard fields, such as Created By and Last Modified By, are purposely omitted from renaming because they track system information.
6. Click **Save**.

Repeat this procedure to translate labels into all other languages used in your organization.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip After renaming a tab or object, rename any custom reports, dashboards, profiles, permission sets, custom fields, and list views that contain the original name. You can modify labels using the Translation Workbench. To rename a standard report, click **Save As** and save it to a folder designed for your new name.

Other tab customization options include:

- Individual users can control which tabs and related lists display for their own logins.
- In addition to the standard tabs provided by Salesforce, users can create entirely new custom tabs depending on their Edition.
- In Enterprise, Unlimited, Performance, and Developer Edition organizations, you can override the tab home page that is displayed when a user clicks a standard, custom, or external object tab. For more information, see [Override Standard Buttons and Tab Home Pages](https://help.salesforce.com/s/articleView?id=platform.links_customize_override.htm&release=264.0.0&type=5 "You can override the behavior of standard buttons—like New, View, or Edit—in Salesforce Classic, Lightning Experience, and mobile independently. You can also override the tab home page that displays when a user clicks a standard, custom, or external object tab.").

#### See Also

- [Considerations for Renaming Tab and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename_considerations.htm&release=264.0.0&type=5 "Before renaming standard and custom tabs and fields, learn how those changes affect your users.")
- [Rename the Chatter Tab](https://help.salesforce.com/s/articleView?id=experience.networks_rename_chatter_tab.htm&type=5&language=en_US)
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&release=264.0.0&type=5 "Salesforce lets you personalize your object model with features like custom fields, page layouts, and validation rules. Depending on which experience of Salesforce you have enabled, these customizations are located in different areas of Setup.")