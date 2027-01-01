---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c8dbb857cf99a4b9d24fb82c7038b6862d2139bf749a5197c82d28781e7a39d
title: Insurance Policy Claims Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_claims_child_component_648123.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_claims_child_component_648123.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7eba760a8263586ad3375b6f668325701f63b9ad7084c8ee0f6bd73caf29bf6
description: Use the Insurance Policy Claims Child component to show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claim. It's a child component that sits inside of the Insurance Policy Claims container component.
products:
  - Insurance
release: "264"
---
# Insurance Policy Claims Child Component

Use the Insurance Policy Claims Child component to show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claim. It's a child component that sits inside of the Insurance Policy Claims container component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyClaimsChild\_nds
- LWC: cfInsPolicyClaimsChild\_nds
- Label: **Insurance Policy Claims Child Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy Claims Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_claims_child.png)

The parts of this component are:

1. An icon to denote the type of claim
2. The claim name
    
    Users can click the name to go to the claim details record.
3. The date the loss was reported
4. The claim amount
5. The claim status

## What Your Users Can Do on this Component

Policyholder site users can click the name of the claim to go to the claim details page.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_claims_child_flexcard.png)

This FlexCard has two state elements:

1. Active: the state that displays when records are available
2. Open: the state that displays when there are no records available

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

This FlexCard contains lots of elements, including:

- Icon elements that have conditions to determine which icon is shown based on the type of claim
- Text elements that display labels we typed in
- Text elements that have conditions set to hide and show the elements in the FlexCard based on information from the data source
- Text elements that hold links to other pages in the Policyholder site
- Field elements whose Output is selected from available fields returned from the data source.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named InsGetPolicyClaimList.

This Data Mapper fetches information from recent claims associated with the policy. Fields in the FlexCard reflect information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview