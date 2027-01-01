---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25ae15d079a9499c7c2cfd06a65ade0fd6455693750652e2e0da390a2580a416
title: Insurance Policy Overview Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_overview_component_648926.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_overview_component_648926.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a227e91478e84bbcc4ce68618661a6cb187ebb2df6f8f05d9336898a20382a2
description: Show your Policyholder site users key information about their policy with the Insurance Policy Overview Component.
products:
  - Insurance
release: "264"
---
# Insurance Policy Overview Component

Show your Policyholder site users key information about their policy with the Insurance Policy Overview Component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyOverview\_nds
- LWC: cfInsPolicyOverview\_nds
- Label: **Insurance Policy Overview Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy Overview component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_overview.png)

The parts of this component are:

1. Policy owner name
2. Policy renewal date
3. Policy mailing address
4. Total policy premium
5. Payment plan number
6. **View more details** button
    
    More details display in the Insurance Policy List Flyout Component.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_overview_flexcard.png)

This FlexCard contains many elements, including:

- Text elements that display labels we typed in.
- Field elements whose output is selected from available fields returned from the data source.
- Flyout action element that contains the insPolicyListFlyout\_nds child card.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Sources Called by this Component

This component calls an Omnistudio Data Mapper named insGetPolicyDetails.

This Data Mapper fetches information from the user's policy record. Elements in the FlexCard reflect information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview