---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43c39fead900a2bbdf3cb0f4e3b2ae9904dca5ac44954e89aeb59ee2b429d857
title: Insurance Policy List Icons Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_list_icons_component_648655.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_icons_component_648655.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddbc1f6fe60bf4d569b90b6b659bac013c4c0973fbd8c515f063a6304231525f
description: Display an icon of your choice to denote the type of policy on the policy list with the Insurance Policy List Icons component.
products:
  - Insurance
release: "264"
---
# Insurance Policy List Icons Component

Display an icon of your choice to denote the type of policy on the policy list with the Insurance Policy List Icons component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyIcon\_nds
- LWC: cfInsPolicyIcon\_nds

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy List Icons component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_icons_in_portal.png)

The parts of this component are:

1. An icon to denote different types of policies.

## FlexCard Structure

![The FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_icons_flexcard.png)

This FlexCard contains:

1. A state element where you set the policy type condition.
2. An image element where you set the icon image.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview