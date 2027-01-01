---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1509e2e7fa742b5adccb1893a0d4d2b45374caae5b9af8d61d36acf64350a4c6
title: Manage Custom Configurations for Themes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/brand_custom_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.brand_custom_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27b3d44fa2ce982f010834a748e9393d1bd8600af2d025e24146a564765035bd
description: Customize your org’s theme with clicks, not code. To personalize your users’ Salesforce experience, add your company’s logo, define your brand colors, and more. Most customizations are available only for custom themes. Some customizations are available only if you built your theme on a specific version of the Salesforce Lightning Design System (SLDS).
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Custom Configurations for Themes

Customize your org’s theme with clicks, not code. To personalize your users’ Salesforce experience, add your company’s logo, define your brand colors, and more. Most customizations are available only for custom themes. Some customizations are available only if you built your theme on a specific version of the Salesforce Lightning Design System (SLDS).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24567e77">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24567e77 ">To view company information:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24567e77 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24567e77 ">To activate, create, edit, or preview a theme:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24567e77 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Theme Details

Available for custom SLDS 1 and custom SLDS 2 themes.

Give your custom theme a name and optional description. An API name generates automatically based on your theme name, but you can customize the API name if needed.

## Branding and Colors

Available for custom SLDS 1 and custom SLDS 2 themes.

Select your brand’s primary color for use throughout your Salesforce org. A color palette complimentary to your brand color generates automatically. The colors in your brand-based color palette are used throughout your Salesforce org. Due to accessibility implications, some color customizations, like global header background color, are available only for SLDS 1 themes.

## Dark Mode

Available for SLDS 2 themes in select editions. See [Salesforce Cosmos Theme and SLDS 2 Availability](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5&language=en_US).

An inversion of the traditional light color scheme, dark mode shows light-colored text and visual elements on a dark background. As an admin, you decide if your users can turn on dark mode or not. If you activate dark mode for your Salesforce org, then every user sees the option to select a color mode when they click their profile picture. The default color mode is light. A user can select dark mode or system mode, which syncs with the light and dark settings configured for their computer. To learn more about color mode, see [Personalize Lightning Experience Display](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.user_overview_lex.htm&type=5).

To share feedback about dark mode, see the [Trailblazer Community Design Trailblazers](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000Gvbx).

## Images

Available for custom SLDS 1 and custom SLDS 2 themes.

Upload images like your company logo, banners, and avatars.

## Advanced Configuration

Available for custom SLDS 2 themes.

Advanced accent colors for components like containers and container content generate automatically based on the brand color that you select. These colors meet Web Content Accessibility Guidelines (WCAG) for color contrast, and we strongly discourage overriding these colors.

If you enable dark mode for your org, dark mode–specific advanced accent colors are also generated.