---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5c2e6a1417ebb66c7029759d70a5dc4ebd6ebc881c1a104405d1544726e4cee
title: Insurance Policy List Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_list_component_648476.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_component_648476.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33dc00114eb1313a186caa81c29226d7d1b67f9d818d195525f2f8dc2d6e4819
description: Show your Policyholder site users a list of insurance policies they have with the Insurance Policy List component. It's a container component that displays a label and a list of policies in the Insurance Policy List Child component.
products:
  - Insurance
release: "264"
---
# Insurance Policy List Component

Show your Policyholder site users a list of insurance policies they have with the Insurance Policy List component. It's a container component that displays a label and a list of policies in the Insurance Policy List Child component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyList\_nds
- LWC: cfInsPolicyList\_nds
- Label: **Insurance Policy List Newport**

This component is designed for desktop. Looking for the Insurance Policy List component designed for mobile? Read [Mobile Insurance Policy List Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_component_648702.htm&release=264.0.0&type=5 "Show your mobile Policyholder site users a list of insurance policies they have with the Mobile Insurance Policy List component. It's a container component that displays a label and a list of policies in the Mobile Insurance Policy List Child component.").

This component is styled with the Newport Design System.

Here's what the Insurance Policy List component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list3.png)

The parts of this component are:

1. A text label:
    
    Your Policies
2. List of policies displayed in the child component.
    
    Read about the child component hereInsurance Policy List Child Component.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list_flexcard.png)

This FlexCard contains:

1. Text element that displays the label we typed in
2. Child FlexCard: insPolicyListChild\_nds

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Insurance Policy List Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_child_component_648540.htm&release=264.0.0&type=5)**  
    Display a list of insurance policies your Policyholder site users have with the Insurance Policy List Child component. It's a child component that sits inside of the Policy List component container and displays information about all of the policies the user has.