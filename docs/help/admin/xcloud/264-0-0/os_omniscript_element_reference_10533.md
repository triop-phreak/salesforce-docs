---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af6bc548e2708ff0a9ced2bbe72c77e1a13611ad8fa952f9aed817a410ae8cf5
title: Omniscript Element Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_element_reference_10533.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_element_reference_10533.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d4a65eedf36299b8436741283c6e6a7456de7b820fb7fd37949d01e9ab8c06
description: The available elements are Omniscripts are organized as groups, Data Mapper actions, standard actions, display elements, functions, input, and Omniscripts (to embed reusable Omniscripts). Each element uses an extendable Lightning web component (LWC).
products:
  - Omnistudio
release: "264"
---
# Omniscript Element Reference

The available elements are Omniscripts are organized as groups, Data Mapper actions, standard actions, display elements, functions, input, and Omniscripts (to embed reusable Omniscripts). Each element uses an extendable Lightning web component (LWC).

When you drag an element to the canvas in an Omniscript, it shows the field label in the designer. In the designer for a managed package, it shows the element name.

- **[Common Omniscript Element Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions__10687.htm&release=264.0.0&type=5)**  
    Each Omniscript element has settings, some of which are unique to that element. Some settings are common among the elements, though some of these setting aren’t available in all elements. To edit these settings, use the Properties pane on the Designer.
- **[Activate Elements in the Omniscript Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_elements_in_the_omniscript_designer_8808.htm&release=264.0.0&type=5)**  
    Activate an inactive element by selecting the element in the Navigation Panel of the Omniscript Designer.
- **[Omniscript Group Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_group_elements_13946.htm&release=264.0.0&type=5)**  
    From the group category, you can organize Omniscript elements. Use step elements to divide the Omniscript into sections. Use edit blocks to group input elements for users to add, edit, or delete records. Create a questionnaire with the radio group element. Use the type ahead block to display a list of results when a user begins typing in an input field.
- **[Omniscript Data Mapper Action Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_data_mapper_action_elements.htm&release=264.0.0&type=5)**  
    Use Data Mapper actions to retrieve, write, or restructure data from one or more related Salesforce objects.
- **[Omniscript Action Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_action_elements_10951.htm&release=264.0.0&type=5)**  
    Use action elements in an Omniscript for executing actions, such as get or update data from one or more Salesforce objects, call a series of actions, send emails or documents for signature, redirect to different pages. Action elements can be either rendered as a button when placed in a Step or Block or run remotely if placed between steps. In either case, you can specify a redirect page, where the user can proceed to the next step or action, or if a button, back to the source step.
- **[Omniscript Display Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_display_elements_13849.htm&release=264.0.0&type=5)**  
    Use the Omniscript Display elements to display rich text and images on the screen to enhance the user interface. The display elements include Line Break and Text Block.
- **[Omniscript Function Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_function_elements_13882.htm&release=264.0.0&type=5)**  
    From the Omniscript function elements, use the formula element to preform calculations that require complex calculations. For array input, use the aggregate element for complex calculations. The Messaging element displays comments, requirements, success, and warning messaging depending on whether the validate expression is true or false.
- **[Omniscript Input Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_input_elements_16001.htm&release=264.0.0&type=5)**  
    When users to change, add, or delete data, add an Omniscript element for a specific type of data, such as email addresses, files, dates, passwords. You can also show information and allow users to select from a list of options, such as radio, checkboxes, multi-select, select, and disclosure elements.