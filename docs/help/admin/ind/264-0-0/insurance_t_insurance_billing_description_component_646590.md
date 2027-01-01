---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82e500c30144b0a3e941bbc587f3dbfd77b485627ce45ca1f411a9b69785347a
title: Insurance Billing Description Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_billing_description_component_646590.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_description_component_646590.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13caae28ded307f6e35f751b95c96cee4ed2ac9e138e83ae5ff8d21aea0afe8d
description: Show your Policyholder site users an overview of their billing information with the Insurance Billing Description component.
products:
  - Insurance
release: "264"
---
# Insurance Billing Description Component

Show your Policyholder site users an overview of their billing information with the Insurance Billing Description component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insBillingDescription\_nds
- LWC: cfInsBillingDescription\_nds
- Label: **Insurance Billing Description Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Billing Description component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_description.png)

The parts of this component are:

1. Text label:
    
    **What's Due**
2. Billing description displayed in a child component.
    
    Read about the Billing Description Child component [hereInsurance Billing Description Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_description_child_component_646670.htm&release=264.0.0&type=5 "Use the Insurance Billing Description Child component to show your Policyholder site users an overview of their billing information, and link them to additional information about their billing account. The Insurance Billing Description Child component sits inside of the Insurance Billing Description component container.").

## What Your Users Can Do on this Component

Once you have configured the placeholder links in the child component to your specifications, you Policyholder site users can:

- Click the **Make Payment** button to make a payment
- Click the **View Statement** button to view the account statement
- Click the **Manage Payment Method** button to update their payment details

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_description_flexcard.png)

This FlexCard contains:

- A text element that displays the label we chose:
    
    **What's Due**
- Child FlexCard: **insBillingDescriptionChild\_nds**

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Insurance Billing Description Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_description_child_component_646670.htm&release=264.0.0&type=5)**  
    Use the Insurance Billing Description Child component to show your Policyholder site users an overview of their billing information, and link them to additional information about their billing account. The Insurance Billing Description Child component sits inside of the Insurance Billing Description component container.