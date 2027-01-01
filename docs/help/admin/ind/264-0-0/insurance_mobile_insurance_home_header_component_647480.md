---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 326cc3b307baec1265be532fc2712e21b2e2b85a8b056d002fa8a0cf516e4e25
title: Mobile Insurance Home Header Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_mobile_insurance_home_header_component_647480.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_home_header_component_647480.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c10b468b58e1835f1b9e53b1548e750b2e0178c4eba51b197d7f6d62e819389
description: Welcome your mobile user to their own personalized Policyholder site with the Mobile Insurance Home Header component.
products:
  - Insurance
release: "264"
---
# Mobile Insurance Home Header Component

Welcome your mobile user to their own personalized Policyholder site with the Mobile Insurance Home Header component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insHomeHeaderMobile\_nds
- LWC: cfInsHomeHeaderMobile\_nds
- Label: **Insurance Header Home Mobile Newport**

This component is designed for mobile. Looking for the Insurance Home Header component designed for desktop? Read [Insurance Home Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_home_header_component_647404.htm&release=264.0.0&type=5 "Welcome your user to their own personalized Policyholder site with the Insurance Home Header component.").

This component is styled with the Newport Design System.

Here's what the Mobile Insurance Home Header component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/home_header_mobile2.png)

The parts of this component are:

1. Welcome message for your user
2. The date the became a policyholder
3. Background image
4. **Manage Account** actions in a child FlexCard
    
    Child FlexCard: **insManageAccountMobile\_nds**

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/home_header_mobile_flexcard2.png)

This FlexCard contains several elements, including:

- An active state element (labeled Home Header Desktop)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    You can update the background image in the style panel for the active state.
    
    The `Background Image` input is a relative path to reference the image in the `InsNewportPortalImages` static resource. You can change this image path to any accessible image.
- Field elements with output selected from available fields returned from the data source
- Child FlexCard: **insManageAccountMobile\_nds**

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named **InsExtractAccountDetails**.

This Data Mapper extracts information from the user's account record. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview