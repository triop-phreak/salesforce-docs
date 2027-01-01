---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a40dac9870a798a470ef1857cb6380d1fea17249c9b64f0314c95e2a9fdbd12
title: Open Claims Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_open_claims_child_component_647795.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_open_claims_child_component_647795.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9963541b174f18da7600205ac387d111dc30c8a778f48dc9b1910a521128dc31
description: Use the Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Insurance Open Claims container component.
products:
  - Insurance
release: "264"
---
# Open Claims Child Component

Use the Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Insurance Open Claims container component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insAccountClaimsChild\_nds
- LWC: cfInsAccountClaimsChild\_nds

This component is designed for desktop. Looking for the Open Claims Child component designed for mobile? Read [Mobile Insurance Open Claims Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_open_claims_child_component_647961.htm&release=264.0.0&type=5 "Use the Mobile Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Mobile Insurance Open Claims container component.").

This component uses the Newport Design System.

Here's what the Open Claims Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_child_2.png)

The parts of this component are:

1. An icon to denote the type of claim
2. The claim name
    
    Users can click the name to go to the claim details record.
3. The date the loss was reported
4. The claim
5. The status of the claim

## What Your Users Can Do on this Component

Policyholder Experience users can click the name of the claim to go to the claim details page.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/open_claims_child_flexcard.png)

This FlexCard has two state elements:

1. Active: the state that displays when records are available
2. Open: the state that displays when there are no records available

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

This FlexCard contains lots of elements, including:

- Icon elements that have conditions to determine which icon is shown based on the type of claim
- Text elements that display labels we typed in directly
- Text elements that have conditions to hide if no data is returned from the data source
- Actions elements that link the user to other pages in the Policyholder site
- Field elements whose Output is selected from available fields returned from the data source.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named **InsReadAccountPolicyClaims**.

This Data Mapper fetches information from recent claims associated with the user's account. Fields in the FlexCard reflect the information gathered by the Data Mapper.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important To display the amount of the claim, you need to update the Data Mapper mapping. Change the output for `InsPolicyClaim:ApprovedAmount` in the Data Mapper from TotalAmount to TotalPrice.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview