---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93bedd8c162fb91d5d6b4fd9eb6b37964b5fbc2857c8d1a86cb46f861b080455
title: Journey and Contact Data in Decision Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_journey_contact_data_decision_splits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_contact_data_decision_splits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 055508ac75eaa75ae1d5ea9033f93836ee542d6b2b14c363fbaa71ade4019100
description: Use journey and contact data in Journey Builder decision splits to direct contacts down a path based on changes to an attribute value during a journey. This step is useful when you want to promote to a specific event, even if that event happened before the contact is admitted to the journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Journey and Contact Data in Decision Splits

Use journey and contact data in Journey Builder decision splits to direct contacts down a path based on changes to an attribute value during a journey. This step is useful when you want to promote to a specific event, even if that event happened before the contact is admitted to the journey.

For example, Northern Trail Outfitters sets up a journey to send messaging to customers who buy shoes from their company. Every time a customer purchases a pair of shoes from NTO, NTO’s Purchases data extension is updated. NTO wants to send messaging that reaches 1) all shoe buyers, and 2) buyers of particular styles of shoe, like hiking boots or sandals. NTO configures the journey's entry event to admit all customers who purchase shoes.

NTO imports customer purchase data into the Purchases data extension, so they create an entry event that uses Purchases as its Event Source.

- NTO names the new journey Shoe Sales Email Series.
- NTO creates an event using Contact Data as the Event Type.
- NTO uses the Purchases data extension as the event source.
- To set up a filter using at-the-moment data, NTO uses contact attributes. They access contact attributes by clicking **Contact Data**.
- NTO drags the PurchaseDate contact attribute into the filter expression, uses the equals operator, and selects Today, then finishes creating the event.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note If you use a scheduled automation to update the entry source data extension, use the operator: `is on or before`.
- NTO drags the email activity onto the canvas to configure a Welcome email to all shoe purchasers.
- NTO configures a waiting period of 3 days.
- NTO wants to begin a campaign tailored to customers according to the type of shoes they purchase. NTO drags a decision split onto the canvas.
- NTO clicks **Create Filter Expression** to configure the first path to include customers who purchased hiking boots, even if they purchased a different kind of shoe more recently. NTO uses the journey data PurchaseItem attribute.
- NTO configures the decision path by setting the filter as follows:
    - PurchaseItem equals hiking boots
- NTO follows the same procedure to configure the three more decision split paths:
    - PurchaseItem equals casual shoes
    - PurchaseItem equals running shoes
    - PurchaseItem equals sandals
- In the next decision split path, NTO sets a filter to segment customers who bought hiking boots, casual shoes, running shoes, or sandals during the journey. This filter enables them to target messaging to customers even when they didn't enter the journey because they bought a specific style of shoe.
    
    NTO clicks contact data to use contact attributes when configuring these paths:
    
    - PurchaseItem equals hiking boots
    - PurchaseItem equals casual shoes
    - PurchaseItem equals running shoes
    - PurchaseItem equals sandals
- NTO leaves the remainder path unconfigured. Contacts who don’t follow any of the configured paths follow the remainder path. These contacts receive different targeted messaging.

NTO now adds an email with specialized content to each path knowing that each customer is receiving email targeted to the purchase.