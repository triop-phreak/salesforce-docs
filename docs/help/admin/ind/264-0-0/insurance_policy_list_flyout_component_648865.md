---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0c86e02fd89140ba8caf93cf4e15d938ae720e5991c3abc2911ab4df98794da
title: Insurance Policy List Flyout Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_list_flyout_component_648865.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_flyout_component_648865.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17ff46d66a9bfd65374344a0df2bb23409c72ec766daad6f4cc4ff3517933207
description: Show your Policyholder site users a breakdown of the policy premium, taxes, and fees right on the policy list with the Insurance Policy List Flyout Component. The Insurance Policy List Flyout component is a child of the Insurance Policy List, Mobile Insurance Policy List, and Insurance Policy Details components.
products:
  - Insurance
release: "264"
---
# Insurance Policy List Flyout Component

Show your Policyholder site users a breakdown of the policy premium, taxes, and fees right on the policy list with the Insurance Policy List Flyout Component. The Insurance Policy List Flyout component is a child of the Insurance Policy List, Mobile Insurance Policy List, and Insurance Policy Details components.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyListFlyout\_nds
- LWC: cfInsPolicyListFlyout\_nds

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy List Flyout component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list_flyout2.png)

The parts of this component are:

1. The policy premium
2. The taxes
3. The fees

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list_flyout_flexcard.png)

This FlexCard contains lots of elements, including:

- Text elements that display labels we typed in
- Field elements with output selected from available fields returned from the data source

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Insurance Policy List Flyout component doesn't call a Data Source. Instead, the parent component needs to pass records in the Data Node import in the action that call this component.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview