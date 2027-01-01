---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 488f32e668f4b713a9a395b8ade6f7ec166f04fe27c7e1bc1a7dcd52d0abf20e
title: Mobile Insurance Recent Activity Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_mobile_insurance_recent_activity_component_649287.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_recent_activity_component_649287.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 560732e0164dff9e99f4d67b566365d78012c1360acb80c804f375edd7db6530
description: Show your mobile Policyholder site users a snapshot of the recent activity on their policies with the Mobile Insurance Recent Activity component.
products:
  - Insurance
release: "264"
---
# Mobile Insurance Recent Activity Component

Show your mobile Policyholder site users a snapshot of the recent activity on their policies with the Mobile Insurance Recent Activity component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insRecentActivityContainerMobile\_nds
- LWC: cfInsRecentActivityContainerMobile\_nds
- Label: **Insurance Recent Activity Container Mobile Newport**

This component is designed for mobile. Looking for the Insurance Recent Activity component designed for desktop? Read [Insurance Recent Activity Component](https://help.salesforce.com/s/articleView?id=ind.insurance_recent_activity_component_649144.htm&release=264.0.0&type=5 "Show your Policyholder site users a snapshot of the recent activity on their policies with the Insurance Recent Activity component.").

This component is styled with the Newport Design System.

Here's what the Mobile Insurance Recent Activity component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/recent_activity_mobile.png)

The parts of this component are:

1. A text label:
    
    **Recent Activity**
2. Recent activity displayed in a child component.
    
    Read about the Mobile Recent Activity Child component [hereMobile Insurance Recent Activity Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_recent_activity_child_component_649346.htm&release=264.0.0&type=5 "Show your mobile Policyholder site users a snapshot of their recent activity with the Mobile Insurance Recent Activity Child component. It's a child component that sits inside of the Mobile Insurance Recent Activity container component.").

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/recent_activity_mobile_flexcard.png)

This FlexCard is a container component that displays the child FlexCard (insRecentActivityChildMobile\_nds) below a text element for the Recent Activity label.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Mobile Insurance Recent Activity Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_recent_activity_child_component_649346.htm&release=264.0.0&type=5)**  
    Show your mobile Policyholder site users a snapshot of their recent activity with the Mobile Insurance Recent Activity Child component. It's a child component that sits inside of the Mobile Insurance Recent Activity container component.