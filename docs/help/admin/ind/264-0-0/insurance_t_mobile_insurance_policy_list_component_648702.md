---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0515562db2700c039a991e840a8e45331e384bd06e6328a2d7a74b13dbe5906f
title: Mobile Insurance Policy List Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_mobile_insurance_policy_list_component_648702.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_component_648702.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b966270b1da26c2ee19110756650a687d68b75c1421db7b2ec398e78dd59905
description: Show your mobile Policyholder site users a list of insurance policies they have with the Mobile Insurance Policy List component. It's a container component that displays a label and a list of policies in the Mobile Insurance Policy List Child component.
products:
  - Insurance
release: "264"
---
# Mobile Insurance Policy List Component

Show your mobile Policyholder site users a list of insurance policies they have with the Mobile Insurance Policy List component. It's a container component that displays a label and a list of policies in the Mobile Insurance Policy List Child component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyListMobile\_nds
- LWC: cfInsPolicyListMobileContainer
- Label: **Insurance Policy List Mobile Newport**

This component is designed for mobile. Looking for the Insurance Policy List component designed for desktop? Read Insurance Policy List Component.

This component is styled with the Newport Design System.

Here's what the Mobile Insurance Policy List Component Looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list_mobile2.png)

The parts of this component are:

1. Text label:
    
    **Your Policies**
2. List of policies displayed in the child component.
    
    Read about this child component [hereMobile Insurance Policy List Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_child_component_648761.htm&release=264.0.0&type=5 "Display a list of insurance policies your mobile Policyholder site users have with the Mobile Insurance Policy List Child component. It's a child component that sits inside of the Mobile Insurance Policy List component container and displays information about policies the user has.").

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list_mobile_flex.png)

This FlexCard is a container component that displays the child FlexCard (insPolicyListChildMobile\_nds) below the text element for the Your Policies label.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Mobile Insurance Policy List Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_child_component_648761.htm&release=264.0.0&type=5)**  
    Display a list of insurance policies your mobile Policyholder site users have with the Mobile Insurance Policy List Child component. It's a child component that sits inside of the Mobile Insurance Policy List component container and displays information about policies the user has.