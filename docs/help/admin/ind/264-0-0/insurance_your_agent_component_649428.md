---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23ea1065ec0cec29674ece1b89f44d08dc77f07e8e637bb19d74f6d5d4ee0502
title: Your Agent Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_your_agent_component_649428.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_your_agent_component_649428.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 264d23644c5556bf04e38bb7df4d929cf429b196a806a067670749f4925323ba
description: Your Policyholder site users can view details and contact their agent from the Your Agent component.
products:
  - Insurance
release: "264"
---
# Your Agent Component

Your Policyholder site users can view details and contact their agent from the Your Agent component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insYourAgent\_nds
- LWC: cfInsYourAgent\_nds
- Label: **Insurance Your Agent Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Your Agent component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/your_agent.png)

The parts of this component are:

1. Text label:
    
    **Your Agent**
2. Agent icon pulled from the source data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    An agent picture can also display next to the icon.
3. Agent name and address
4. Email button
    
    Opens an email modal with the agent's email address pre-filled.
5. Website button
    
    Launches the agent's website in a new window.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/your_agent_flexcard.png)

This FlexCard contains several elements, including:

- Text element that displays the label we typed in
- Field elements with output selected from available fields returned from the data source
- Elements with conditions to hide or show the element based on data returned from the DataRaptor
- Action elements that launch new windows

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

The Your Agent component calls the InsReadAccountContactDetails Omnistudio Data Mapper.

The Data Mapper fetches details about the agent associated with the user's account. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview