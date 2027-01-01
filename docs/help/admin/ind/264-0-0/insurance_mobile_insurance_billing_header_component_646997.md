---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6ee12e409c76d11e9de61fb535b303a08bac92e44362cd270eb4e38e17a2ebd
title: Mobile Insurance Billing Header Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_mobile_insurance_billing_header_component_646997.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_billing_header_component_646997.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 937aa4e8bf041efc7df04b68aadade6e4477104ce7456bb96e2f3882f8d3b4fa
description: The Mobile Insurance Billing Header component displays a Billing info label and the policyholder's name for your mobile Policyholder site users.
products:
  - Insurance
release: "264"
---
# Mobile Insurance Billing Header Component

The Mobile Insurance Billing Header component displays a Billing info label and the policyholder's name for your mobile Policyholder site users.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insHeaderBillingInfoMobile\_nds
- LWC: cfInsHeaderBillingInfoMobile\_nds
- Label: **Insurance Header Billing Info Mobile Newport**

This component is designed for mobile. Looking for the Insurance Billing Header component designed for desktop? Read [Insurance Billing Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_header_component_646904.htm&release=264.0.0&type=5 "The Insurance Billing Header component displays a Billing info label and the policyholder's name for your Policyholder site users.").

This component is styled with the Newport Design System.

Here's what the Mobile Insurance Billing Header component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_header_mobile2.png)

The parts of this component are:

1. Returns the user to the Home page
2. Text label
    
    Text: **Billing Info**
3. Policyholder's name
4. Background image

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_header_mobile_flexcard2.png)

This FlexCard has two state elements:

1. Active (labeled Billing Header Desktop): the state that displays when records exist
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    You can update the background image in the style panel for the active state.
    
    The `Background Image` input is a relative path to reference the image in the `InsNewportPortalImages` static resource. You can change this image path to any accessible image.
2. Open (labeled Open Billing Header Desktop): the state that displays when no records exist

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

This FlexCard contains lots of elements, including:

- Text element that displays the label we typed in
- Field elements with output selected from available fields returned from the data source
- Action element with a link to return the user to the Home page

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

The Mobile Insurance Billing Header component calls the InsExtractAccountDetails Omnistudio Data Mapper.

This Data Mapper extracts information from the user's account record. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview