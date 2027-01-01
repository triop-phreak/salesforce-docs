---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96b655a5cfacf4de140a92d22a5708e7098b92c30271c88bc24733c8a0f99556
title: Override Translations in Second-Generation Managed Packages and Unlocked Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/entering_translated_terms_in_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.entering_translated_terms_in_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0e05d4ecf57cbdc507cfd531d34048ea5c999111de0453ecc1d5e0471706b23
description: You can override metadata translations for custom objects in namespaced unlocked packages and second-generation managed packages. For example, override the label on a custom field or workflow task.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Override Translations in Second-Generation Managed Packages and Unlocked Packages

You can override metadata translations for custom objects in namespaced unlocked packages and second-generation managed packages. For example, override the label on a custom field or workflow task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40006e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40006e78 ">To override metadata translations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40006e78 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Overriding translations in second-generation managed packages and unlocked packages has limitations:

- You can’t override translations for standard objects in packages.
- You can’t override translations for global picklist value sets.
- You can’t override data translations.

If you installed a managed package that includes translations, those translated values appear to users regardless of whether the language is active on the Translation Language Settings Setup page. Before you can override those translations, you must select languages for your org and enable Translation Workbench.

1. From Setup, in the Quick Find box, enter Override, and then select **Override**.
2. Select the Package that you’re overriding.
3. Select the Language that you're entering your overrides in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The Language list shows the languages that meet these criteria:
    
    - The language is in the package that’s associated with this namespace.
    - There is at least one translation for the language, or it’s the package default language.
4. Select a Setup Component. See Metadata Available for Translation for a list of translatable components.
5. Depending on the setup component, select the next options.
    
    The aspect is a part of the setup component that you can translate. For example:For global value sets and picklist values, you can translate inactive values by selecting **Show Inactive Values**.
    
    - Workflow tasks have an object (for example, Account or Contact) and aspect (Subject or Comment).
    - Custom Report Types have a custom report type entity (Custom Report Type, Custom Report Type Column, or Custom Report Type Layout Section) and aspect (field label or description).
    - Flows have a flow type (Flow and Autolaunched Flow), a flow name, and a flow component (Definition, Version, Screen Info, Screen Field, and Choice). Flow components can have a flow version, screen, or aspect.
6. To enter new values, double-click in the translation column. You can press TAB to advance to the next editable field or SHIFT-TAB to go to the previous editable field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The Out of Date column indicates the possibility that the term needs translation because the primary label has been updated. When editing a button or link label, you see the Button or Link Name column, which is used to refer to the component when using SOAP API.
7. Click **Save**.

#### See Also

- [Select Languages for Your Org](https://help.salesforce.com/s/articleView?id=xcloud.admin_select_languages_for_your_org.htm&type=5&language=en_US)
- [Enable or Disable Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&release=264.0.0&type=5 "Translation Workbench allows you to specify languages for translation, assign translators, and manage your translations through the workbench or bulk translation.")
- [Metadata Available for Translation](https://help.salesforce.com/s/articleView?id=platform.translatable_customizations.htm&release=264.0.0&type=5 "You can translate metadata labels only for certain Salesforce Setup components.")