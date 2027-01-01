---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cce112cbfdf3600c39bc12c40608a7b8e3c7684df0341c3436061cd114a5b016
title: Insurance Policy Billing Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_policy_billing_child_component_646789.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_policy_billing_child_component_646789.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 756e5c3bf11235f70c6402f9736e8f069258fdafaf19b38c3cefe2149c67df93
description: Show your Policyholder Experience site users an overview of the amount due for their policies with the Insurance Policy Billing Child component. The Insurance Policy Billing Child component sits inside of the Insurance Billing Description Child component container.
products:
  - Insurance
release: "264"
---
# Insurance Policy Billing Child Component

Show your Policyholder Experience site users an overview of the amount due for their policies with the Insurance Policy Billing Child component. The Insurance Policy Billing Child component sits inside of the Insurance Billing Description Child component container.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyBillingChild\_nds
- LWC: cfInsPolicyBillingChild\_nds
- Label: **Insurance Policy Billing Child Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Policy Billing Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_billing_child.png)

The parts of this component are:

1. Policy name
2. Amount due

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_billing_child_flexcard.png)

This FlexCard contains field elements with output selected from available fields returned from the data source.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named **InsExtractAccountBilingDetails**.

This Data Mapper extracts billing information from the user's account. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview