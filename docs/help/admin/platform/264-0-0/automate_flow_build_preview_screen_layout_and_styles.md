---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62c4385c2acfb0b1b311a29469203a8dd63f372365a2627de8c1478f7789799d
title: Preview Screen Layout and Styles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_preview_screen_layout_and_styles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_preview_screen_layout_and_styles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d108f47c94410921f55cef796150b559a62278b4ffad306814139bf2b62476b
description: See how your screen flows appear to users when the flows are added to Lightning Experience and Experience Cloud sites. Ensure that the flows match the look and feel of Lightning Experience or Experience Cloud sites before you activate the flows. Additionally, preview how your screen looks on different screen sizes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Preview Screen Layout and Styles

See how your screen flows appear to users when the flows are added to Lightning Experience and Experience Cloud sites. Ensure that the flows match the look and feel of Lightning Experience or Experience Cloud sites before you activate the flows. Additionally, preview how your screen looks on different screen sizes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d280521e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280521e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280521e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

#### See Also

- [Customize the Theme of Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_theme_customize.htm&type=5&language=en_US)
- [Brand Your Org in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.brand_your_org_in_lightning_experience.htm&type=5&language=en_US)
- [Add a Flow to a Lightning Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&type=5&language=en_US)
- [Add a Screen Flow to an Experience Builder Site Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external_community.htm&type=5&language=en_US)

## Preview How the Screen Looks in Lightning Experience and Experience Cloud Sites

Previewing a style only simulates the appearance and doesn't affect the actual run-time theme or style settings of the screen or its components. The selected style applies to all screens in the screen flow and isn't saved after you close the flow. You can only apply SLDS1 Lightning themes to your screens. Additionally, you can apply style settings from Aura and Lightning Web Runtime (LWR) sites to your screens.

1. Create or edit a screen flow.
2. Add or edit a screen element.
3. To see how your screen appears on Lightning pages or Experience Cloud sites, under Preview Style, select a Lightning theme, or an Experience Cloud site.
    
    Preview Style supports only SLDS1 Lightning themes.
    
    If an Experience Cloud site theme doesn't appear in the Preview Style dropdown, publish the Experience Cloud site, then reload Flow Builder.
    
    ![An Edit Screen window where the Twilight Mauve Preview Style is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_exp_site_theme.png)

## Preview How the Screen Looks in Different Form Factors

See how your screen element appears on different screen sizes by using Preview Size. The run-time size of your screen or its components isn't affected by changes to the preview size for a screen in a screen flow. Preview Size only simulates the appearance of your screen on different screen sizes.

1. Create or edit a screen flow.
2. Add or edit a screen element.
3. Add or edit a screen component.
4. To preview your screen on devices of different sizes, under Preview Size, select **Large**, **Medium**, or **Small**.