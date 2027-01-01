---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae604b66f809fa492057aae0bfbbd5533db7958ea041f7542b4a9f6cf7795221
title: Insurance Articles Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_articles_child_component_646525.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_articles_child_component_646525.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18bf3752ea0caa6241975842c843d43ed74404a124b44a71e1d8bc893d0bcf7a
description: Show your Policyholder site users articles that they might find helpful and interesting with the Insurance Articles Child component. It's a child component that sits inside of the Insurance Articles container component.
products:
  - Insurance
release: "264"
---
# Insurance Articles Child Component

Show your Policyholder site users articles that they might find helpful and interesting with the Insurance Articles Child component. It's a child component that sits inside of the Insurance Articles container component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insArticlesChild\_nds
- LWC: cfInsArticlesChild\_nds

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Articles Child component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/articles_child.png)

The parts of this component are:

1. Article image
2. Article title
3. Article description

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/articles_child_flex_2.png)

This FlexCard has two state elements:

1. Active: the state that displays when records exist
2. Open: the state that displays when no records exist

To learn more about how to work with FlexCard states, read [FlexCard States](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcard_states.htm&type=5) .

This FlexCard contains field elements with output selected from available fields returned from the data source.

## Data Sources Called by this Component

The Articles Child component uses Apex Remote calls (the `getNBARecommendations` method for `EinsteinStrategyService`) to find articles that may interest your Policyholder Experience user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To configure this component, you need to create an [Einstein Strategy Service](https://help.salesforce.com/articleview?id=https://help.salesforce.com/s/.htm&type=5) and name it getNBARecommendations.

![Illustrates the Data Source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/articles_child_data.png)

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview