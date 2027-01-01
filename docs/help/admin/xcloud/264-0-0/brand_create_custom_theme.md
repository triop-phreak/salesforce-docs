---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c777560fddb107a39a39f9c8a897e99be02005d6c67ff337371680ceff87324
title: Create a Custom Theme
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/brand_create_custom_theme.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.brand_create_custom_theme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cec730dd193c4a9febada1f122da51b42b6285be97d670f52be47e407058c1db
description: To define your brand’s unique identity within Salesforce, create a custom theme. As an admin, you can specify your custom theme’s color palette, and upload your company logo and your own background images. Use a custom theme to rally your team around important initiatives, like a campaign or new product launch. Or you can make sure that your team’s work fits seamlessly into the rest of your company's environment.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a Custom Theme

To define your brand’s unique identity within Salesforce, create a custom theme. As an admin, you can specify your custom theme’s color palette, and upload your company logo and your own background images. Use a custom theme to rally your team around important initiatives, like a campaign or new product launch. Or you can make sure that your team’s work fits seamlessly into the rest of your company's environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65755e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65755e81 ">To view company information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65755e81 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65755e81 ">To activate, create, edit, or preview a theme:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65755e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Themes and Branding, and then select **Themes and Branding**.
2. To create a custom Salesforce Lightning Design System (SLDS) 2 theme, click **New Theme**.
    
    Or, to create a custom SLDS 1 theme, click ![Dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/dropdown.png) and then click **New SLDS 1 Theme**. Themes built on SLDS 2 use the newest design system and pave the way for advanced features and customizations through CSS-based styling hooks, next-generation components, modern web standards, and more.
3. Customize your theme.
    
    You can enhance custom themes in many ways, such as adding your unique brand color and logo, and default group and user profile banners. For custom SLDS 2 themes, you can configure advanced accent colors. See [Manage Custom Configurations for Themes](https://help.salesforce.com/s/articleView?id=xcloud.brand_custom_configurations.htm&release=264.0.0&type=5 "Customize your org’s theme with clicks, not code. To personalize your users’ Salesforce experience, add your company’s logo, define your brand colors, and more. Most customizations are available only for custom themes. Some customizations are available only if you built your theme on a specific version of the Salesforce Lightning Design System (SLDS).").
4. Save your changes.
5. Click **Preview** to see how your theme looks, or click **Activate** to make your theme live for all of your users.
6. If your org currently uses a Salesforce Lightning Design System (SLDS) 1 theme and you activate a custom SLDS 2 theme, click **Activate** again to confirm that you intend to activate SLDS 2 for your org. Similarly, if your org currently uses an SLDS 2 theme and you activate a custom SLDS 1 theme, click **Activate** again to confirm that you intend to deactivate SLDS 2 for your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Note: When you activate an SLDS 2 theme, you enable SLDS 2 for your org. If you change your active theme from an SLDS 2 theme to an SLDS 1 theme, you disable SLDS 2 for your org. See [Transition to SLDS 2](https://www.lightningdesignsystem.com/2e1ef8501/p/8184ad-transition-to-slds-2).

Your designers and engineers can take your custom SLDS 2 themes even further and create user interfaces that are consistent with Salesforce design principles, visual language, and best practices. To learn how to design and build with SLDS 2, see [Salesforce Lightning Design System 2](https://www.lightningdesignsystem.com/2e1ef8501/p/85bd85-lightning-design-system-2).