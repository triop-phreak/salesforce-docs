---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f34792637446bcce15f22761823e2d986799e9a1bd7cfb6b4610c5e97dc80fa
title: Insurance Policy Header Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_header_component_648304.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_header_component_648304.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae58a3b791a539a862d983084fd22375b0d8db522f792cc5afb06f3aac4db2ce
description: Display the policy name and key policy data for your Policyholder Experience site users with the Insurance Policy Header Component.
products:
  - Insurance
release: "264"
---
# Insurance Policy Header Component

Display the policy name and key policy data for your Policyholder Experience site users with the Insurance Policy Header Component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insHeaderPolicy\_nds
- LWC: cfInsHeaderPolicy\_nds
- Label: **Insurance Header Home Newport**

This component is designed for desktop. Looking for the Insurance Policy Header component designed for mobile? Read [Mobile Insurance Policy Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_header_component_648386.htm&release=264.0.0&type=5 "Display the policy name and key policy data for your mobile Policyholder site users with the Mobile Insurance Policy Header Component.").

This component is styled with the Newport Design System.

Here's what the Insurance Policy Header component looks like when it's rendered in the Policyholder site:

![Illustrate how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_header.png)

The parts of this component are:

1. A link that returns the user to the Home page
2. Policy name
3. Policy number
4. Background image

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_header_flexcard.png)

This FlexCard contains lots of elements, including:

- An active state element (labeled Policy Header Desktop)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    You can update the background image in the style panel for the active state.
    
    The `Background Image` input is a relative path to reference the image in the `InsNewportPortalImages` static resource. You can change this image path to any accessible image.
- Field elements with output selected from available fields returned from the data source
- An action element with a link to return the user to the Home page

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Sources Called by this Component

The Policy Header component calls the InsGetPolicyDetails Omnistudio Data Mapper.

This Data Mapper extracts information about the user's policy. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview