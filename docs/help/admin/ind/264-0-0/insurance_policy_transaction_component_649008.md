---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d32fc32138e3e56af93a9b87122ffe05707f3a5cdba50abe4b011c33643d1dbc
title: Insurance Policy Transaction Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_transaction_component_649008.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_transaction_component_649008.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85ed62b75fb389d878c750bd1c6420b0b10824726f2f8390fdc269eb9e1edbaf
description: Show your Policyholder site users recent transactions on their policy with the Insurance Policy Transaction component. It's a container component that displays a label and a list of transactions in the child component.
products:
  - Insurance
release: "264"
---
# Insurance Policy Transaction Component

Show your Policyholder site users recent transactions on their policy with the Insurance Policy Transaction component. It's a container component that displays a label and a list of transactions in the child component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyTransactionsContainer\_nds
- LWC: cfInsPolicyTransactionsContainer\_nds
- Label: **Insurance Policy Transactions Container Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy Transaction component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_transactions2.png)

The parts of this component are:

1. A text label:
    
    **Transactions**
2. Transactions displayed in a child component.
    
    Read about the Policy Transactions Child component hereInsurance Policy Transaction Child Component.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_transaction_flexcard.png)

This FlexCard contains:

1. Text element that displays the label we type in
2. Child Flexcard: **insPolicyTransactionsChild\_nds**

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn how to customize this kind of component, see [Digital Experience Site Component Customization Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_digital_experience_site_component_customization_overview_649514.htm&release=264.0.0&type=5 "We've provided out-of-the-box components for Insurance Experience sites, but we know you'll probably want to brand them with your logos, icons, colors, and fonts for your customers to see. You can also customize the data that's displayed.").

- **[Insurance Policy Transaction Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_transaction_child_component_649070.htm&release=264.0.0&type=5)**  
    Display a list of recent transactions on a policy to your Policyholder site users with the Insurance Policy Transaction Child component. It's a child component that sits inside of the Insurance Policy Transactions container component.