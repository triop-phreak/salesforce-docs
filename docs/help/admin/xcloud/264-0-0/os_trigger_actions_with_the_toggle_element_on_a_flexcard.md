---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4feb99a834f04536a7952a78150559bbb4bb4e6b902f019541ce213d8ad8c513
title: Trigger Actions with the Toggle Element on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_trigger_actions_with_the_toggle_element_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_actions_with_the_toggle_element_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35701c93a71bb01f49688b0da5de33f1dc044a8254ed341a7068a0fac5cffee1
description: For the managed package runtime, trigger an action when a user clicks a toggle element on a Flexcard. Let a user pick between two states, enable or disable an option, or select multiple options. When a user selects the element, its value is sent as a parameter to the action as true or false, or a comma-separated list of user-selected options with the {element.value} merge field.
products:
  - Omnistudio
release: "264"
---
# Trigger Actions with the Toggle Element on a Flexcard (Managed Package)

For the managed package runtime, trigger an action when a user clicks a toggle element on a Flexcard. Let a user pick between two states, enable or disable an option, or select multiple options. When a user selects the element, its value is sent as a parameter to the action as true or false, or a comma-separated list of user-selected options with the {element.value} merge field.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

You can also update the data source with the selected value of the Toggle element for all toggle types except Checkbox Group and Checkbox Group Button.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

Beginning Winter '22, access the Toggle element from the Inputs section of the Build panel. Before Winter '22, access the Toggle element from the Elements section of the Build panel.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

example

Example: Suspend a Device

As an admin you want customers to be able to suspend a mobile device in their account.

Create a Flexcard whose data source gets a list of a customer's active mobile devices. The data source returns an IsSuspended field with a true or false value. Add an Image element that displays a picture of the device. Add a Toggle element that enables the user to select the device to suspend. Create an Omniscript that holds the Flexcard and performs functions to update the customer's account.

Configure the Toggle element to bind the {isSuspended} data field to the element value and send the updated record with an Update Omniscript action. Your Omniscript can then use an Omnistudio Data Mapper Post Action to update the customer's account with the new data.

1. In the Flexcard Designer, drag a **Toggle** element from the Build panel into a state on the canvas.
2. (Optional) From the Properties panel, update the element name in the **Element Name** field.
3. From the **Toggle Type** dropdown, select the type of toggle element to use. See [Flexcard Toggle Element Type Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_toggle_element_type_reference.htm&release=264.0.0&type=5 "For the managed package runtime, select how to trigger an action when a user clicks a Toggle element on a Flexcard. Enable a user to pick between two states, enable or disable an option, or select multiple options to trigger an action.").
4. To configure the selected toggle type, see [Flexcards Toggle Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_toggle_properties.htm&release=264.0.0&type=5 "For the managed package runtime, toggle element properties are configurable in the Property Panel when you select a Toggle element in the Flexcard Designer. Trigger an action when a user selects a Toggle element.").
5. To bind the value of the toggle element to a data field with a boolean (true or false) value, perform the following tasks:
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    You can’t bind the value of a toggle element to a data field for toggle types Checkbox Group and Checkbox Group Button.
    
    1. Click into **Checked** to bind the value of the toggle element in one of two ways:
        
        - To bind the value to an existing data field, select a data merge field that has a boolean value. For example, if your data source has the data node `"IsActive": true`, select {IsActive} in **Checked**.
        - To bind the value to a new data field, enter a unique name to create the field in the data JSON. Enter as a merge field with alphanumeric characters and no spaces. For example, {ShowContent} or {show2ndryContent}.
    2. Check **Update Data Source**.
        
        Beginning Winter '22, check **Field Binding**.
6. (Optional) To disable the element, from the **Disabled** field, select from one of the following options:
    
    - Select true.
    - To disable the toggle element based on the boolean (true or false) value of a merge field, select the merge field from the dropdown.
        
        For example, on a Flexcard whose data source returns Cases, you can disable a toggle element if the record's IsEscalated field is true.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        The merge field must have a boolean (true or false) value. If the value is a string, **Disabled** returns false.
7. (Optional) To add a class to the element's container, enter a class in the **Extra Class** field.
8. To configure the action that gets triggered when the element is clicked:
    
    1. Click **Add Action**.
    2. To configure action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
    3. To pass the toggle element's value as a parameter, click **Input Parameters**.
    4. Enter any name in the **Key** field.
    5. Enter {element.value} in the **Value** field.
    6. To pass the value to an action without Input Parameters, such as a [Navigate](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_from_a_flexcard_with_the_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to an external web address, or within Lightning Experience, Lightning communities, or the Salesforce mobile app from a Navigate Action element on a Flexcard. For example, allow a user to navigate to a Policy record page by clicking an action element on a Flexcard that lists Account Policies.") action whose target is a Web Page, enter the key/value pair as URL parameters. For example, /apex?keyname={element.value}.
9. (Optional) To add conditions that must be met for the element to display, see [Add Conditions to a Flexcard Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_conditions_to_a_flexcard_element.htm&release=264.0.0&type=5 "For the managed package runtime, display or hide data based on the value of a data field. For example, display an alert icon or supplemental text for escalated Cases. Apply conditions to any element listed in the Build panel of the Flexcard Designer.").
10. (Optional) To style your element, click **Style** to open the Style panel, and see [Style Flexcard Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements.htm&release=264.0.0&type=5 "For the managed package runtime, configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. From the Style panel in the Flexcard Designer, design backgrounds, text, and borders; adjust heights, widths, and spacing inside and between elements; apply classes and inline styles; make your element responsive; and more.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    If the selected **Toggle Type** is a **Checkbox Button**, see [Flexcards Toggle Style Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_toggle_style_properties.htm&release=264.0.0&type=5 "For the managed package runtime, configure style properties specific to the Toggle element from the Style panel in the Flexcard Designer.").

What’s next: Preview your Flexcard. See [Preview a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, preview your Flexcard's appearance and functionality before publishing it to a Lightning page or Experience Builder site. In Preview, test how your Flexcard looks on multiple devices and test the functionality of action links and other interactive elements.").

- **[Flexcard Toggle Element Type Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_toggle_element_type_reference.htm&release=264.0.0&type=5)**  
    For the managed package runtime, select how to trigger an action when a user clicks a Toggle element on a Flexcard. Enable a user to pick between two states, enable or disable an option, or select multiple options to trigger an action.
- **[Flexcards Toggle Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_toggle_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, toggle element properties are configurable in the Property Panel when you select a Toggle element in the Flexcard Designer. Trigger an action when a user selects a Toggle element.