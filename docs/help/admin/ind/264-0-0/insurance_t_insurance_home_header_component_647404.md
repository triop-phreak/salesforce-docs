---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ee047468a46b0368166abd4305d92d2c52cabcf1bbf341889b2293cf95c4bc5
title: Insurance Home Header Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_home_header_component_647404.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_home_header_component_647404.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96b9f0fda2a0b0dfb89ddde0169a55f0dc5755dfe899657ae517696608782e25
description: Welcome your user to their own personalized Policyholder site with the Insurance Home Header component.
products:
  - Insurance
release: "264"
---
# Insurance Home Header Component

Welcome your user to their own personalized Policyholder site with the Insurance Home Header component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insHeaderHome\_nds
- LWC: cfInsHeaderHome\_nds
- Label: **Insurance Header Home Newport**

This component is designed for desktop. Looking for the Insurance Home Header component designed for mobile? Read [Mobile Insurance Home Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_home_header_component_647480.htm&release=264.0.0&type=5 "Welcome your mobile user to their own personalized Policyholder site with the Mobile Insurance Home Header component.").

This component is styled with the Newport Design System.

Here's what the Insurance Home Header component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/home_header2.png)

The parts of this component are:

1. Welcome message for your user
2. The date they became a policyholder
3. Background image

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/home_header_flexcard.png)

This FlexCard contains:

- An active state element (labeled Home Header Desktop)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    You can update the background image in the style panel for the active state.
    
    The `Background Image` input is a relative path to reference the image in the `InsNewportPortalImages` static resource. You can change this image path to any accessible image.
- Field elements with output selected from available fields returned from the data source

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named **InsExtractAccountDetails**.

This Data Mapper extracts information from the user's account record. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview