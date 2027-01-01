---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dcd7a09107997ff6ef1092d16c36daf987e9aff445a2d6c9da4ef226e2e43f8
title: Mobile Insurance Manage Policy Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_mobile_insurance_manage_policy_component_647648.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_manage_policy_component_647648.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea35238d291f9901a7cf70a42040a86432e2540712469fb3e273c519735ed6bf
description: Quickly link your mobile Policyholder site users to common policy management tasks with the Mobile Insurance Manage Policy component.
products:
  - Insurance
release: "264"
---
# Mobile Insurance Manage Policy Component

Quickly link your mobile Policyholder site users to common policy management tasks with the Mobile Insurance Manage Policy component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insManagePolicy\_nds
- LWC: cfInsManagePolicy\_nds
- Label: **Insurance Manage Account Mobile Newport**

This component is designed for mobile. Looking for the Insurance Manage Policy component designed for desktop? Read [Insurance Manage Policy Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_manage_policy_component_647566.htm&release=264.0.0&type=5 "Quickly provide your Policyholder site users with links to common policy management tasks with the Insurance Manage Policy component.")

This component is styled with the Newport Design System.

Here's what the Mobile Insurance Manage Policy component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_actions_mobile.png)

The parts of this component are:

1. Dropdown menu label:
    
    **Manage Policy**
2. Actions that launch pre-defined OmniScripts
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The actions that are available are dependent on the type of the policy.

## What Your Users Can Do on this Component

Policyholder Experience users can use the links in the Mobile Insurance Policy Actions component to update their coverages.

## FlexCard Structure

![Illustrates the FlexCard UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_actions_flexcard_mobile.png)

This FlexCard contains many elements, including:

- State elements with conditions on the policy type
- Menu elements with actions
    
    Each of these actions launches an OmniScript.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

The Policy Actions component calls the InsGetPolicyDetails DataRaptor.

The DataRaptor fetches policy information for use in the Manage Policy OmniScripts.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview