---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a08361619cea20851df1b75be97bb2affbe6435af47a3be799a9cf13c91fd38b
title: Insurance Policy Details Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_details_component_648218.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_details_component_648218.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8292adeeb5e7d665ea1be30f59ce54683e3e36db42c087503dc35b92b3996778
description: Show your Policyholder site users details about insured items associated with their policy with the Insurance Policy Details component.
products:
  - Insurance
release: "264"
---
# Insurance Policy Details Component

Show your Policyholder site users details about insured items associated with their policy with the Insurance Policy Details component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Looking for the Policy Details Component designed for FSC? Read [FSC Insurance Policy Details Component](https://help.salesforce.com/s/articleView?id=ind.insurance_fsc_insurance_policy_details_component_647316.htm&release=264.0.0&type=5 "Show your Policyholder site users details about insured items associated with their FSC policy with the FSC Insurance Policy Details component.").

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyItemsDetail\_nds
- LWC: cfInsPolicyItemsDetail\_nds
- Label: **Insurance Policy Details Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy Details component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_details.png)

The parts of this component are:

1. Text label:
    
    **My Vehicles**
2. Details about the insured item displayed in a custom Lightning web component.
    
    Clicking the **View more details** link opens an extended view of the insured item details.

## What Your Users Can Do on this Component

Policyholder Experience users can click the **View more details** link to see an expansive breakdown of the details relating to the insured item. Your users can also click on drivers or insured items associated with the policy in this expanded view. This opens a window containing the record details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can also set up an action that launches an OmniScript or a web page by defining the attribute `createNewAction` in the Lightning web component properties.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_details_flexcard.png)

This FlexCard contains:

- Text element that displays a label
- The insPolicyItems custom Lightning web component

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component uses the `getPolicyDetails` method for the `InsuranceAssetHandler` Apex remote class to bring information into the Lightning web component.

![Illustrates the Data Source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_details_data.png)

The Lightning web component displays this information to your Policyholder Experience user.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview