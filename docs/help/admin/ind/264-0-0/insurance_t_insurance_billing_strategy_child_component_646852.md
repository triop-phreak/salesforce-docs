---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d75871313317a1adae3f24c3227d0271ee63e239b66638c41853197752803298
title: Insurance Billing Strategy Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_billing_strategy_child_component_646852.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_strategy_child_component_646852.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7a32599faa830e454fc2c3c0a7ec43c0facb2008a6c6db2c8a2996098be5c61
description: Provide your Policyholder site users with billing option strategies the help them manage their accounts with the Insurance Billing Strategy Child component. The Insurance Billing Strategy Child component sits inside of the Insurance Billing Description component.
products:
  - Insurance
release: "264"
---
# Insurance Billing Strategy Child Component

Provide your Policyholder site users with billing option strategies the help them manage their accounts with the Insurance Billing Strategy Child component. The Insurance Billing Strategy Child component sits inside of the Insurance Billing Description component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: InsBillingStrategyChild\_nds
- LWC: cfInsBillingStrategyChild\_nds

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_strategy_flexcard.png)

This FlexCard contains elements, including text elements that display text from the data source.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

The Billing Strategy Child component uses Apex Remote calls (the `getNBARecommendations` method for `EinsteinStrategyService`) to find billing strategies that may help your Policyholder site user.

![Illustrates the Data Source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/billing_strategy_data.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To configure this component you need to create an [Einstein Strategy Service](https://help.salesforce.com/articleview?id=https://help.salesforce.com/s/.htm&type=5) and name it getNBARecommendations.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview