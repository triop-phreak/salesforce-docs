---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e3d99a037a5bee4034a45aa5ea505f3ad45c93525e84539e5f00b4a4c3752bd
title: Insurance Policy List Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_list_child_component_648540.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_child_component_648540.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6274792c48f1898bba19d2094d81d15bb2958567d2b31ffc759d5874cc3049
description: Display a list of insurance policies your Policyholder site users have with the Insurance Policy List Child component. It's a child component that sits inside of the Policy List component container and displays information about all of the policies the user has.
products:
  - Insurance
release: "264"
---
# Insurance Policy List Child Component

Display a list of insurance policies your Policyholder site users have with the Insurance Policy List Child component. It's a child component that sits inside of the Policy List component container and displays information about all of the policies the user has.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyListChild\_nds
- LWC: cfInsPolicyListChild\_nds

This component is designed for desktop. Looking for the Insurance Policy List Child component designed for mobile? Read [Mobile Insurance Policy List Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_child_component_648761.htm&release=264.0.0&type=5 "Display a list of insurance policies your mobile Policyholder site users have with the Mobile Insurance Policy List Child component. It's a child component that sits inside of the Mobile Insurance Policy List component container and displays information about policies the user has.").

This component is styled with the Newport Design System.

Here's what the Insurance Policy List Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list_child2.png)

The parts of this component are:

1. Policy Icon
    
    The icon displayed is dependent upon the policy type and comes from the Insurance Policy List Icons Component.
2. Policy name link
    
    A user can click this link to go to the Details page for this policy.
3. Policy status
4. Policy number
5. Total premium amount
6. Policy term
    
    The effective date - expiration date of the policy
7. Policyholder name
8. An action that launches the Insurance Policy List Flyout Component

## What Your Users Can Do on this Component

- Click the name of the policy to go to the policy details page
- Click the View Details link to see details about the premium and surcharges for this policy

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_list_child_flex4.png)

This FlexCard has two state elements:

1. Active (labeled Policy Item): the state that displays when records are available
2. Open: the state that displays when there are no records available

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

This FlexCard contains lots of elements, including:

- Child Flexcard: insPolicyIcon\_nds
    
    This child FlexCard displays an icon that corresponds to the type of policy.
- Text elements that display labels we typed in
- Field elements with output selected from available fields returned from the data source
- Text elements that hold links to other pages in the Policyholder site
- Elements that have conditions set to hide and show the element in the FlexCard based on information from the data source
- Action element that redirects the user to the policy record page
- Action element that calls the child card **insPolicyListFlyout**

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named **InsReadAccountPolicies**.

This Data Mapper fetches information from the user's policies. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Insurance Policy List Icons Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_icons_component_648655.htm&release=264.0.0&type=5)**  
    Display an icon of your choice to denote the type of policy on the policy list with the Insurance Policy List Icons component.