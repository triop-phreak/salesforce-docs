---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97f7296fb8445f655497aa81619d12878225fa7236d8779264b22f2dcc0d0c1f
title: Add a Multi-Select Input Element to a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_multi_select_input_element_to_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_multi_select_input_element_to_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9b9a17066cf35e0fc79f481127e676639477d59fb18fe3c5b919cd182e502c9
description: For the managed package runtime, add a Multi-Select Input element on a Flexcard to enable users to select from multiple options. You can display options as images, checkboxes, buttons, or a dropdown list. From the Properties panel, configure properties and custom attributes, add an action, and add conditions.
products:
  - Omnistudio
release: "264"
---
# Add a Multi-Select Input Element to a Flexcard (Managed Package)

For the managed package runtime, add a Multi-Select Input element on a Flexcard to enable users to select from multiple options. You can display options as images, checkboxes, buttons, or a dropdown list. From the Properties panel, configure properties and custom attributes, add an action, and add conditions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199409e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e46 ">
              <p style="margin-bottom:0;">Available beginning Winter '22.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Flexcards tab, click a version of a Flexcard to open the Flexcard Designer.
2. From the Build panel, click **Inputs**, and drag the **Multi-Select** element onto the canvas.
3. (Optional) From the Properties panel, update the element name in the **Element Name** field.
4. Configure properties common to all Input elements:
    
    - (Optional) In **Field Binding**, bind the value of the input element to an existing or new data field. See [Bind a Flexcard Input Value to a Data Field (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_bind_a_flexcard_input_value_to_a_data_field.htm&release=264.0.0&type=5 "For the managed package runtime, bind the value of an Input element to a new or existing data field in your Flexcard's data source. When a user updates the input value, the data JSON updates. You can use the new data like any other piece of data from a data source. For example, update the value of an attribute sent from a parent to a child Flexcard based on user input.").
    - In **Field Label**, enter the label that appears next to the element.
    - (Optional) Check **Required** if the user must enter or select a value for this input element.
    - (Optional) Check **Read-only** to disable the ability to modify the input values.
    - (Optional) In **Help Text**, enter helpful text about the purpose of the input field. This feature adds an info icon (i) next to the element's label, which when hovered over displays the text.
5. Select the **Display Mode** for your radio items. Available modes are:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199409e182">
                  <p style="margin-bottom:0;">Mode</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199409e188">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e182 ">
                  <p style="margin-bottom:0;">Vertical</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e188 ">
                  <p style="margin-bottom:0;">Displays options as checkboxes stacked on top of each other.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e182 ">
                  <p style="margin-bottom:0;">Horizontal</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e188 ">
                  <p style="margin-bottom:0;">Displays options as checkboxes next to each other.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e182 ">
                  <p style="margin-bottom:0;">Button Group</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e188 ">
                  <p style="margin-bottom:0;">Displays options as inline buttons.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e182 ">
                  <p style="margin-bottom:0;">Image</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e188 ">
                  <p style="margin-bottom:0;">Displays options as images.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e182 ">
                  <p style="margin-bottom:0;">Combobox</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199409e188 ">
                  <p style="margin-bottom:0;">Displays options as a dropdown list.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. If **Display Mode** is **Image**, configure the following properties:
    
    - **Control Width**: The width of the image in pixels. Default is 100.
    - **Control Height**: The height of the image in pixels. Default is 100.
    - **Image Count In Row**: How many images to display per row. Default is 3.
    - **Enable Caption**: To display the label as a caption underneath the image, enter true. To hide caption, enter false.
7. If **Display Mode** is **Combobox**, configure the following property:
    
    - **Placeholder**: To suggest to the user the type of content to enter, enter temporary text that displays inside the input field.
8. To enter the options from which the user can select, click **\+ Add New** in the **Options** section. Configure the following properties:
    
    - **Label**: Enter the visible label for the option. Click into the field to select from a list of merge fields available from your data source. Or enter plain text.
    - **Value**: Enter the value of the option. Click into the field to select from a list of merge fields available from your data source. Or enter plain text.
    - **Use As a Default Value**: Set as the default option. A default option isn’t available when **Display Mode** is **Combobox**.
    - **Image**: If the **Display Mode** is **Image**, select an image from the **Select an Image from Content Document** dropdown, or **Upload Image**.
9. (Optional) To configure additional properties available to the element, click **\+ Add New** in the **Custom Attributes** section. For each new attribute, perform the following tasks:
    
    1. Click into the **Attribute** field to select from an attribute in the dropdown. See [RadioGroup Lightning Web Component ReadMe (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_radiogroup_lightning_web_component_readme.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains a RadioGroup LWC ReadMe for each Vlocity release.") for available attributes.
    2. In the **Value** field, enter a value for the attribute.
10. To execute an action when a user interacts with the input element, click **\+ Add Action**, and see [Add a Click Event to a Flexcard Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_click_event_to_a_flexcard_element.htm&release=264.0.0&type=5 "For the managed package runtime, enable an element on a Flexcard to perform an action when clicked. Supported elements include Image, Block, Icon, and Toggle.").
11. (Optional) To add conditions that must be met for the element to display, see [Add Conditions to a Flexcard Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_conditions_to_a_flexcard_element.htm&release=264.0.0&type=5 "For the managed package runtime, display or hide data based on the value of a data field. For example, display an alert icon or supplemental text for escalated Cases. Apply conditions to any element listed in the Build panel of the Flexcard Designer.").
12. (Optional) To style your element, click **Style** to open the Style panel, and see [Style Flexcard Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements.htm&release=264.0.0&type=5 "For the managed package runtime, configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. From the Style panel in the Flexcard Designer, design backgrounds, text, and borders; adjust heights, widths, and spacing inside and between elements; apply classes and inline styles; make your element responsive; and more.").