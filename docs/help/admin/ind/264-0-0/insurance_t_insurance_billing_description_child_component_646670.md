---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c70010a77f65d4cd0139bb98c0e8b48b5e9587214147e7fce45591e5e529eb8f
title: Insurance Billing Description Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_billing_description_child_component_646670.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_description_child_component_646670.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 221286d5e0b4782c0da13f30b853a562499b6998612276a8b7c569250f097b83
description: Use the Insurance Billing Description Child component to show your Policyholder site users an overview of their billing information, and link them to additional information about their billing account. The Insurance Billing Description Child component sits inside of the Insurance Billing Description component container.
products:
  - Insurance
release: "264"
---
# Insurance Billing Description Child Component

Use the Insurance Billing Description Child component to show your Policyholder site users an overview of their billing information, and link them to additional information about their billing account. The Insurance Billing Description Child component sits inside of the Insurance Billing Description component container.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insBillingDescriptionChild\_nds
- LWC: cfInsBillingDescriptionChild\_nds

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Billing Description Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_description_child_2.png)

The parts of this component are:

1. Total amount due
2. The due date
3. Child FlexCard: **insPolicyBillingChild\_nds**
    
    Displays the policy name and amount due for each policy the user has.
4. **Make Payment** button that opens the payment window
5. **View Statement** button that serves as a placeholder to configure an action that launches an account statement window.
6. Account billing information including:
    
    - Billing Account Number
    - Card Type
    - Payment Method
7. **Manage Payment Details** button that serves as a placeholder to configure an action that launches an account statement window.

## What Your Users Can Do on this Component

Once you have configured the placeholder links to your specifications, your Policyholder site users can:

- Click the **Make Payment** button to make a payment
- Click the **View Statement** button to view the account statement
- Click the **Manage Payment Method** button to update their payment details

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_description_child_flexcard.png)

This FlexCard has two state elements:

1. Active: the state that displays when records exist
2. Open: the state that displays when no records exist

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

This FlexCard contains lots of elements, including:

- Text elements that display labels we typed in
- Text elements that have conditions to hide or show the element based on returned data from the data source
- Field elements with output selected from available fields returned from the data source
- Action elements with placeholder links
- Child FlexCards: **insPolicyBillingChild\_nds** and **InsBillingStrategyChild\_nds**.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named **InsExtractAccountBilingDetails**.

This Data Mapper extracts the billing information from the user's account. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Insurance Policy Billing Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_policy_billing_child_component_646789.htm&release=264.0.0&type=5)**  
    Show your Policyholder Experience site users an overview of the amount due for their policies with the Insurance Policy Billing Child component. The Insurance Policy Billing Child component sits inside of the Insurance Billing Description Child component container.
- **[Insurance Billing Strategy Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_strategy_child_component_646852.htm&release=264.0.0&type=5)**  
    Provide your Policyholder site users with billing option strategies the help them manage their accounts with the Insurance Billing Strategy Child component. The Insurance Billing Strategy Child component sits inside of the Insurance Billing Description component.