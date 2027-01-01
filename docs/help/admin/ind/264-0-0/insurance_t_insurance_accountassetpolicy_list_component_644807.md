---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 374914e1b09fb7fb3d48bbb33c5bc3e1411d0062f6f313e81df12b6bdf0bd575
title: Insurance Account (Asset) Policy List Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_accountassetpolicy_list_component_644807.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_accountassetpolicy_list_component_644807.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58fed4227b6474b18546a3111240c1a39d30e5ca53681223d84e88b0661adc1d
description: On this component, brokers can see a list plus key details about each policy attached to a specific account.
products:
  - Insurance
release: "264"
---
# Insurance Account (Asset) Policy List Component

On this component, brokers can see a list plus key details about each policy attached to a specific account.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

This component is designed to work for Vlocity Insurance implementations that use the Asset object model for policy data.

If you're looking for a policy list component to use with policies stored on the FSC Insurance Policy object model, see [Insurance Account Insurance Policy List Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_insurance_policy_list_component_644687.htm&release=264.0.0&type=5 "On this component, brokers can see a list plus key details about each policy attached to a specific account.").

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: **insAccountPolicyList**
- LWC: **cfInsAccountPolicyList**
- Label: **Insurance Account Policy List**

This component is optimized for both desktop and mobile.

This component uses the Lightning design system. Newport isn't supported.

Here's what the Account Policy List component looks like when it's rendered in the Broker site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_accountpolicylist.png)

The parts of this component are:

1. Icon for the policy
2. Policy name link
    
    A user can click this link to go to the Details page for this quote
3. Policy number
4. Total premium
    
    The value of TotalAmountForTerm
5. Policy Term
    
    The effective date - expiration date of the policy
6. Term
    
    The policy term
7. Link to a flyout that displays the premium breakdown, including premium, taxes, and fees
8. Policy status

## What Your Users Can Do on this Component

- Click the name of the policy to go to the policy details page
- Click the **View Details** link to see details about the premium and surcharges for this policy

## What this Component Does

This component pulls information about all the policies connected to the specified account and displays each policy with supporting data in a list.

## FlexCard Structure

![The FlexCard Structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_accountpolicylist_fc.png)

This FlexCard contains lots of elements, including:

- Icon elements that display Salesforce SVG elements
- Text elements that display labels we typed in directly
- Text elements that have conditions set to pull and display text from the data source
- Field elements that have Output set to pull and display data from the data source
- Action element that calls the child card **insAccountPolicyListFlyout**

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

This card has two states:

1. Active: Policies present for the specified account
    
    When there's more than one policy attached to an account, an instance of this FlexCard structure is populated for each policy and the instances are displayed in a list.
2. Inactive: No policy present for the specified account

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

## Data Sources Called by this Component

This component calls an Omnistudio Data Mapper named `InsGetAccountPolicyList`.

This Data Mapper pulls information from each policy attached to the specified account. Elements in the FlexCard include keys that get replaced by the values in the Data Mapper and displayed to the user.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Insurance Account Policy List Flyout](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_policy_list_flyout_644916.htm&release=264.0.0&type=5)**  
    Users can click a link on the Insurance Account Insurance Policy List Component or the Insurance Account (Asset) Policy List Component component to see the contents of this component, which shows additional information about the price of the policy.