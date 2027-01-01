---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b2ddfa0d2089d5160fc3f8328b620783292556397ff751db871fa05b7e9f6f3
title: Mobile Insurance Footer Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_mobile_insurance_footer_component_647237.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_footer_component_647237.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c529ce50ccbe505f95cc6add2f00bde632b3e02eaf96f4d0d07a4b64dc5aa45
description: Provide your mobile Policyholder site users with links to helpful resources with the Mobile Insurance Footer component. We have included placeholder links that you can replace with your own links.
products:
  - Insurance
release: "264"
---
# Mobile Insurance Footer Component

Provide your mobile Policyholder site users with links to helpful resources with the Mobile Insurance Footer component. We have included placeholder links that you can replace with your own links.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insFooterMobile\_nds
- LWC: cfInsFooterMobile\_nds
- Label: **Insurance Footer Mobile Newport**

This component is designed for mobile. Looking for the Footer component designed for desktop? Read [Insurance Footer Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_footer_component_647161.htm&release=264.0.0&type=5 "Provide your Policyholder site users with links to helpful resources with the Insurance Footer component. We have included placeholder links that you can replace with your own links.").

This component is styled with the Newport Design System.

Here's what the Mobile Insurance Footer component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/f/footer_mobile.png)

The parts of this component are:

1. Collapsible Block Elements with a visible label for each block:
    
    - **CONNECT**
    - **SHOP**
    - **HELP & SUPPORT**
2. Actions Elements with links to other pages
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    The links provided out-of-the-box are placeholders. You need to update this component with your own links.

## What Your Users Can Do on this Component

Mobile Policyholder site users can click links to navigate to record pages or websites, or launch OmniScripts.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/f/footer_mobile_flexcard_2.png)

This FlexCard displays the insFooter\_nds FlexCard and contains:

- Collapsible block elements with labels we typed in
- Action elements that hold placeholders for you to customize

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview