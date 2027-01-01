---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0e979e02ccf2e58bfc8372ae9db0eb3660cea1f24b7fd988002423ad6c2da8c
title: Mobile Insurance Account Actions Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_mobile_insurance_account_actions_component_646299.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_account_actions_component_646299.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13abfd7314cb37b18717eae552c55542c75dc3be77dfee82353d706e516da227
description: Quickly provide your mobile Policyholder site users with links to common account management tasks with the Mobile Insurance Account Actions component. The Mobile Insurance Account Actions component sits inside of the Mobile Insurance Header component.
products:
  - Insurance
release: "264"
---
# Mobile Insurance Account Actions Component

Quickly provide your mobile Policyholder site users with links to common account management tasks with the Mobile Insurance Account Actions component. The Mobile Insurance Account Actions component sits inside of the Mobile Insurance Header component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insManageAccountMobile\_nds
- LWC: cfInsManageAccountMobile\_nds
- Label: **Insurance Manage Account Mobile Newport**

This component is designed for mobile. Looking for the Insurance Account Actions component designed for desktop? Read [Insurance Account Actions Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_actions_component_646375.htm&release=264.0.0&type=5 "Quickly provide your Policyholder site users with links to common account management tasks with the Insurance Account Actions component.").

This component is styled with the Newport Design System.

Here's what the Mobile Insurance Account Actions component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/account_actions_mobile.png)

The parts of this component are:

1. Dropdown menu label:
    
    **Manage Account**
2. Actions configured for the menu that launch pre-defined OmniScrips:
    
    - **View Billing Info**
    - **Update Contact Methods**
    - **Print ID Cards**
    - **Change Address**

## What Your Users Can Do on this Component

Mobile Policyholder site users can use the links in the Mobile Insurance Account Actions component to update their personal information and preferences. Your users are also linked to other common tasks like printing ID cards or viewing billing information.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/ins_account_actions_flexcard_mobile.png)

The FlexCard contains a menu element with four actions. Each of these actions launches an OmniScript.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview