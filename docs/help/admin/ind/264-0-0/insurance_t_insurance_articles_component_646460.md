---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bc32aa1c7604dfc6ccfd35dc634fc5e7d7b9ff8e3358140a87e364b92997bb0
title: Insurance Articles Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insurance_articles_component_646460.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_articles_component_646460.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bda1b7c392fb1881fb0923970906089b7a25ff2338555c7a51f52a16da378507
description: Show your Policyholder site users interesting and relevant articles to help keep them up-to-date on the latest news about your company with the Insurance Articles Component.
products:
  - Insurance
release: "264"
---
# Insurance Articles Component

Show your Policyholder site users interesting and relevant articles to help keep them up-to-date on the latest news about your company with the Insurance Articles Component.

This component is composed of a FlexCard and the LWC compiled from the FlexCard:

- FlexCard: insArticles\_nds
- LWC: cfInsArticles\_nds
- Label: **Insurance Articles Newport**

This component is designed for desktop and mobile.

This component is styled with the Newport Design System.

Here's what the Insurance Articles component looks like when it's rendered in the Policyholder site:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/articles.png)

The parts of this component are:

1. Text label
    
    Text: **Articles**
2. Articles Child component
    
    Learn more about the [Insurance Articles Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_articles_child_component_646525.htm&release=264.0.0&type=5 "Show your Policyholder site users articles that they might find helpful and interesting with the Insurance Articles Child component. It's a child component that sits inside of the Insurance Articles container component.").

## FlexCard Structure

![Illustrates the FlexCard structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/articles_flexcard.png)

This FlexCard contains elements, including:

- Text element that displays the label we typed in directly
- Child FlexCard: **insArticlesChild\_nds**

You can add, remove, and change any of these elements based on what you want your users to see. To learn how see [Add Elements to a FlexCard](https://help.salesforce.com/s/articleview?id=xcloud.os_add_elements_to_a_flexcard.htm&type=5). Other good topics to read to learn about how this FlexCard works include [FlexCards Display Elements Reference](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_display_elements_reference.htm&type=5), [FlexCards Menu Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_menu_properties.htm&type=5), and [FlexCards Action Properties](https://help.salesforce.com/s/articleview?id=xcloud.os_flexcards_action_properties.htm&type=5).

Many of the elements of this card contain Custom CSS styles. You can make changes to these styles to create a different look and feel. To learn how to work with Custom CSS in FlexCards, see [Apply Custom CSS to a FlexCard Element](https://help.salesforce.com/s/articleview?id=xcloud.os_apply_custom_css_to_a_flexcard_element.htm&type=5) .

## Customize this Component

To learn about how to customize this kind of component, see the Digital Experience Site Component Customization Overview

- **[Insurance Articles Child Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_articles_child_component_646525.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users articles that they might find helpful and interesting with the Insurance Articles Child component. It's a child component that sits inside of the Insurance Articles container component.