---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67ff8cfdbc510d227deb340fbdef75d7ac3bb24232f56e46c856a9b7edf3ea8c
title: Insurance Recent Activity Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_recent_activity_child_component_649207.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_recent_activity_child_component_649207.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828fb7b2f7a77f339f7dd3aad41e671d1720d7712d9c860b1ac9c857034c8a5f
description: Show your Policyholder site users a snapshot of their recent activity with the Insurance Recent Activity Child component. It's a child component that sits inside of the Insurance Recent Activity container component.
products:
  - Insurance
release: "264"
---
# Insurance Recent Activity Child Component

Show your Policyholder site users a snapshot of their recent activity with the Insurance Recent Activity Child component. It's a child component that sits inside of the Insurance Recent Activity container component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insRecentActivityChild\_nds
- LWC: cfInsRecentActivityChild\_nds
- Label: **Insurance Recent Activity Container Newport**

This component is designed for desktop. Looking for the Insurance Recent Activity Child component designed for mobile? Read [Mobile Insurance Recent Activity Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_recent_activity_child_component_649346.htm&release=264.0.0&type=5 "Show your mobile Policyholder site users a snapshot of their recent activity with the Mobile Insurance Recent Activity Child component. It's a child component that sits inside of the Mobile Insurance Recent Activity container component.").

This component is styled with the Newport Design System.

Here's what the Insurance Recent Activity Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/recent_activity_child.png)

The parts of this component are:

1. The date the activity occurred.
2. The title and status of the activity.
3. A link to the activity record.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/recent_activity_child_flex2.png)

This FlexCard has two state elements:

1. Active: the state that displays when records are available
2. Open: the state that displays when there are no records available

This FlexCard contains lots of elements, including:

- Field elements with output selected from available fields returned from the data source
- Action element that links the user to the activity record

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

The Recent Activity Child component gathers data with the InsAccount\_GetStories Integration Procedure.

![Illustrates the Data Source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/recent_activity_child_data.png)

This Integration Procedure pulls information from the account record. Fields in the FlexCard reflect the information gathered by the Integration Procedure.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview