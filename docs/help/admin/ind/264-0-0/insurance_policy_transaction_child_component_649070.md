---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 276eecdbd1c748113c464501986aaa9641784184a38133e0d42cf428c10cfc07
title: Insurance Policy Transaction Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_transaction_child_component_649070.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_transaction_child_component_649070.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd8a50423ac0e0799cfc43760e1a08abe01f630bfafefa706abb927685650d33
description: Display a list of recent transactions on a policy to your Policyholder site users with the Insurance Policy Transaction Child component. It's a child component that sits inside of the Insurance Policy Transactions container component.
products:
  - Insurance
release: "264"
---
# Insurance Policy Transaction Child Component

Display a list of recent transactions on a policy to your Policyholder site users with the Insurance Policy Transaction Child component. It's a child component that sits inside of the Insurance Policy Transactions container component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insPolicyTransactionsChild\_nds
- LWC: cfInsPolicyTransactionsChild\_nds
- Label: **Insurance Policy Transactions Child Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Policy Transaction Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_transactions_child2.png)

The parts of this component are:

1. The transaction type
2. The date the transaction occurred
3. The transaction amount

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_trans_child_flex2.png)

This FlexCard has two state elements:

1. Active: the state that displays when records are available
2. Open: the state that displays when there are no records available

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

This FlexCard contains field elements with output selected from available fields returned from the data source.

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Data Source Called by this Component

This component calls an Omnistudio Data Mapper named **InsGetPolicyTransactionList**.

This Data Mapper pulls information from the policy record. Fields in the FlexCard reflect the information gathered by the Data Mapper.

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview