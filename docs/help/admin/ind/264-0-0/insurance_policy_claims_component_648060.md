---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4030d51ecce1773bf38a785ec48de317e85ac6ee688b635da5965514baa84ffb
title: Insurance Policy Claims Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_claims_component_648060.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_claims_component_648060.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0315a82449e0e075501b373b05a94ba0df1377cb02a7bae2846f0bd8d8482c7c
description: Show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claims with the Insurance Policy Claims component.
products:
  - Insurance
release: "264"
---
# Insurance Policy Claims Component

Show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claims with the Insurance Policy Claims component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyClaimsContainer\_nds
- LWC: cfInsPolicyClaimsContainer\_nds
- Label: **Insurance Policy Claims Container Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy Claims component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_claims.png)

The parts of this component are:

1. Text label:
    
    **Open Claims**
2. Open claims displayed in a child component.
    
    Read about the Policy Claims child component hereInsurance Policy Claims Child Component.

## What Your Users Can Do on this Component

Policyholder site users can click the name of the claim to go to the claim detail page.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_claims_flexcard.png)

This FlexCard has a text element that displays the label we chose and holds the insPolicyClaimsChild\_nds child FlexCard.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Insurance Policy Claims Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_claims_child_component_648123.htm&release=264.0.0&type=5)**  
    Use the Insurance Policy Claims Child component to show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claim. It's a child component that sits inside of the Insurance Policy Claims container component.