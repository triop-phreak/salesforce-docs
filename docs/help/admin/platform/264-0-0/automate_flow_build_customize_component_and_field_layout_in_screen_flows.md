---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b53fc43a725d889afbe13cae8bd1a30da7356fdebda10547d8bc3158c78760ec
title: Customize Screen Style and Layout in a Screen Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_customize_component_and_field_layout_in_screen_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_customize_component_and_field_layout_in_screen_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b797f4e93060c37dbeadee1db1d7390d9c9a610a1a59ff173c73d0776b57495
description: Get the look that you want by changing the style of your entire screen or individual components. Organize your screen components into columns, and adjust component width and vertical alignment to control spacing and positioning. Style changes override the theme styling for your org or Experience Cloud site. If you enter an invalid value for a style property, the screen flow uses your theme’s style property instead.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Customize Screen Style and Layout in a Screen Flow

Get the look that you want by changing the style of your entire screen or individual components. Organize your screen components into columns, and adjust component width and vertical alignment to control spacing and positioning. Style changes override the theme styling for your org or Experience Cloud site. If you enter an invalid value for a style property, the screen flow uses your theme’s style property instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d315828e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315828e61 ">To edit a screen flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d315828e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Salesforce Lightning Design System: Grid](https://summer-20.lightningdesignsystem.com/utilities/grid/)
- [Considerations for Screen Component Styling](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_applying_style_properties_to_screen_components.htm&language=en_US)
- [Flow Screen Output Component: Section](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_section.htm&language=en_US)
- [Get a Basic Screen Flow Ready for Users](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_a_screen_flow.htm&release=264.0.0&type=5 "Create a basic screen flow and get it ready for your users to run. Add screen elements and screen components to gather information, set up what happens with that information, test that everything works, and roll it out to your users.")

## Customize the Screen Style

Change the border and colors of your screen.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If your flow runs from a Quick Action on a record page, you can’t override the screen style settings. Instead, your org or Experience Cloud site uses the default theme styling.

1. Open a screen flow, and click the screen element's header to open the Screen Properties panel.
2. Click the Style tab.
3. To change the screen style, go to the Set Container Style section and adjust properties as needed.
4. To change the label in the screen header, go to the Set Header Style section and adjust properties as needed.
5. To change the buttons in the screen footer, go to the Set Footer Style section and adjust properties as needed.

## Change a Component's Style

You can change the colors, border, and other visual properties of some screen components.

1. Open a screen flow, and click a component on the screen canvas to open the properties panel for that component.
2. On the Style tab, go to the Set Styles section if present, and adjust the properties as needed.
    
    The available options depend on the type of component. The Text Color options affect only the text within the component, not the component label.
3. Save your changes.

## Organize Screen Components and Fields

Arrange your screen layout by using sections. Each section can have up to 4 columns, and a screen can have up to 12 columns. You can adjust the column width and the vertical alignment of the components and add a header to each column.

1. Open a screen flow, and in the Components list, click **Section**. The section component's properties panel opens.
2. Adjust the column width and add an optional header.
3. Add screen components to the column.
    
    You can add up to four columns in a section.
4. Save your changes.

## Change a Component’s Width and Vertical Alignment

A screen has a 12-column layout. The width specifies the number of horizontal columns that the component or field spans. The vertical alignment determines the position of the component or field relative to other elements on the screen.

1. Open a screen flow, and add a screen component.
    1. In the Components list, click a component.
        
        The component properties panel opens.
2. On the Style tab, go to the Set Layout section.
3. To change a component’s width, from the Width dropdown list, select the number of columns it spans.
    
    The screen canvas is divided into 12 equal columns. The width of a component equals the number of columns that it spans.
    
    ![In the Style tab of the screen properties editor, the width of the number component is set to 3 of 12 columns.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_component_width.png)
4. To change a component’s vertical alignment, from the Vertical Alignment dropdown list, select an option.
    
    ![In the Style tab of the screen properties editor, the vertical alignment of the number component is set to Top.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_vertical_alignment.png)
5. Save your changes.