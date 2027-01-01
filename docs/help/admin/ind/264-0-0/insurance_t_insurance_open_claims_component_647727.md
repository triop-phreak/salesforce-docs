---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 718d6af7771243272214bb29fc1160073ab15f7006aa0328c612a213f1e1df34
title: Insurance Open Claims Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_open_claims_component_647727.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_open_claims_component_647727.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5eb6c05f806e2dcff123f20941192a4772a7c2777659e5bc3624e1ae38f0288
description: Show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims with the Insurance Open Claims component.
products:
  - Insurance
release: "264"
---
# Insurance Open Claims Component

Show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims with the Insurance Open Claims component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insAccountClaims\_nds
- LWC: cfInsAccountClaims\_nds
- Label: Insurance Account Claims Newport

This component is designed for desktop. Looking for the Insurance Open Claims component designed for mobile? Read [Mobile Insurance Open Claims Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_open_claims_component_647894.htm&release=264.0.0&type=5 "Show your mobile Policyholder users a snapshot of their open claims, and link them to additional information about the claims with the Mobile Insurance Open Claims component.").

This component is styled with the Newport Design System.

Here's what the Insurance Open Claims component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/open_claims.png)

The parts of this component are:

1. Text label:
    
    **Open Claims**
2. Open claims displayed in a child component.
    
    Read about the Open Claims Child component [hereOpen Claims Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_open_claims_child_component_647795.htm&release=264.0.0&type=5 "Use the Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Insurance Open Claims container component.").

## What Your Users Can Do on this Component

Policyholder site users can click the name of the claim to go to the claim details page.

## FlexCard Structure

![Illustrate the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/open_claims_flexcard.png)

1. Text element that displays the label we typed in
2. Child FlexCard: **insAccountClaimsChild\_nds**

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Open Claims Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_open_claims_child_component_647795.htm&release=264.0.0&type=5)**  
    Use the Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Insurance Open Claims container component.