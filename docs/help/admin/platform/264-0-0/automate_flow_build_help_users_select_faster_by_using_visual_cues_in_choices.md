---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62e202fc306080fb196bbffd89fd134f7bb8df7cc8842ea9a056b6a31575555f
title: Help Users Select Faster by Using Visual Cues in Choices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_help_users_select_faster_by_using_visual_cues_in_choices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_help_users_select_faster_by_using_visual_cues_in_choices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6445118a68a17cd2d8201c79c189d95a9e4e1bb00dde5a3f8cad9decb508a25
description: Associate familiar icons with choices to help users make selections faster. Choice resources with icons display as dropdown lists in Choice Lookup components and as tiles in Visual Picker components at run time. Icon-based choice resources are supported in all screen-based flows except Field Service Mobile and Discovery Framework Data Capture.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Help Users Select Faster by Using Visual Cues in Choices

Associate familiar icons with choices to help users make selections faster. Choice resources with icons display as dropdown lists in Choice Lookup components and as tiles in Visual Picker components at run time. Icon-based choice resources are supported in all screen-based flows except Field Service Mobile and Discovery Framework Data Capture.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d46949e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46949e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46949e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

When you use choice resources with icons in the Visual Picker component, at run time users see tiles with the icons. When you use choice resources with icons in the Choice Lookup component, users see a dropdown list with the icons at run time. Icon-based choice resources are supported in all screen-based flows except Field Service Mobile and Discovery Framework Data Capture.

#### See Also

- [Flow Resource: Choice](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_choice.htm&language=en_US)
- [Flow Screen Input Component: Choice Lookup](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_choice_lookup.htm&language=en_US)
- [Flow Screen Input Component: Visual Picker](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_visual_picker.htm&language=en_US)

## Add Icons to Choice Resources

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    - From the Automation Lightning app, click **New** | **Screen Automations** | **Screen Flow.**
    - From Setup, click **New Flow** | **Screen Automations** | **Screen Flow.**.
3. Create a choice resource.
    1. Open the Toolbox by clicking ![Toolbox icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_toolbox.png)
    2. Click **New Resource.**
    3. Select the resource type. For example, select **Choice**.
    4. Enter an API Name. For example, enter Phone.
    5. Configure the rest of the resource.
    6. To select an icon for a choice resource, under the Customize User Interface section, click **Choose Icon**.
        
        ![The New Resource window with the Choose Icon button under Customize User Interface.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_choose_icon_button_in_choice_resource.png)
        
        Choice Lookup and Visual Picker components display plain text labels for your choices at run time. They don’t show any rich text formatting applied to the choice labels in the choice resources.
    7. Select an icon from the available Utility, Doctype, or Standard Salesforce Lightning Design icons. To view all the available Utility, Doctype, and Standard Salesforce Lightning Design icons, see [Icons](https://summer-20.lightningdesignsystem.com/icons/).
        
        ![The Choose Icon window with the call Utility icon selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_chosen_icon.png)
        
        The name of the selected icon appears under Icon.
        
        ![The utility icon call is selected under Icon in the Customize User Interface section of the new choice resource window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_selected_icon_in_choice_resource.png)
    8. Save your work.

## Use Choices with Icons in the Visual Picker Component

When you add choices with icons to the Visual Picker component, at run time the choices appear as tiles with icons.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    - From the Automation Lightning app, click **New** | **Screen Automations** | **Screen Flow.**
    - From Setup, click **New Flow** | **Screen Automations** | **Screen Flow.**.
3. Add and configure a screen element.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_plus_icon.png), and select **Screen**.
    2. Edit the generated label and description if needed. Flow Builder generates them based on the element's configuration, and the API name populates based on the label.
4. To add the Visual Picker component to the screen, in the Components list, click **Visual Picker**.
5. To enable users to select one or more choices at run time, select an option under Let Users Select Multiple Options.
6. To add choices with icons to the visual picker component, add one or more text type choices that have icons (1).
    
    ![The visual picker screen editor, with the Visual Picker Size and Let Users Select Multiple Options sections highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_visual_picker_screen_editor.png)
7. To change the tile size in your Visual Picker component, enter small, medium, or large under Visual Picker Size (2).
    
    Here’s an example of a Visual Picker component that asks users to select their preferred mode of communication at run time.
    
    ![The visual picker component shows the Phone, SMS, Email, Whatsapp, and In person tiles with icons at run time.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_visual_picker_with_icons.png)
    
    Here's another example of a visual picker component that asks users to pick a horizontal alignment option at run time.
    
    ![The visual picker component shows the left align, center align, and right align tiles with icons at run time.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_visual_picker_with_icons_2.png)

## Use Choices with Icons in the Choice Lookup Component

When you add choices with icons to a Choice Lookup component, at run time the choices appear as a dropdown list with icons.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a screen flow.
    - From the Automation Lightning app, click **New** | **Screen Automations** | **Screen Flow.**
    - From Setup, click **New Flow** | **Screen Automations** | **Screen Flow.**.
3. Add and configure a screen element.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_use_online_form_create_record/automate_flow_build_example_use_online_form_create_record_plus_icon.png), and select **Screen**.
    2. Edit the generated label and description if needed. Flow Builder generates them based on the element's configuration, and the API name populates based on the label.
4. To add the Choice Lookup component to the screen, in the Components list, click **Choice Lookup .**.
    
    ![The Choice Lookup screen editor, where choices with icons have been added.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_choice_lookup_screen_editor.png)
5. To enable users to select one or more choices at run time, select an option under Let Users Select Multiple Options.
6. To add choices with icons to the Choice Lookup component, add one or more text type choices that have icons.
    
    Here's an example of a Choice Lookup Component at run time, that asks users to select their preferred mode of communication.
    
    ![The Choice Lookup component at run time with icons such as Phone, SMS, Email, Whatsapp, and In Person next to the choices.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_choice_lookup_with_icons.png)
    
    In this example of a Choice Lookup component, users pick a horizontal alignment option.
    
    ![The Choice Lookup component at run time with icons such as Left Align, Center Align, and Right Align next to the choices.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_choice_lookup_with_icons_2.png)