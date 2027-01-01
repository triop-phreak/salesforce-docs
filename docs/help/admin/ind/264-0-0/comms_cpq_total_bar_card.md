---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5476e75571e1ae98252b9bfad32ca27eb3ec6134d215d88c2df2006dc4ab77ba
title: cpq-total-bar-card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_total_bar_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_bar_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 337c14e978a9ff773f440297317dc729bc922dad9a4f735fecf1cddcbb3adcc5
description: The cpq-total-bar-card card renders the total bar in the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-total-bar-card

The cpq-total-bar-card card renders the total bar in the cart.

**Title**

Total Card

**Filter**

None

**Card Session Variables**

None

**Data Source**

None

**States**

- Active Opportunity
- Active Quote
- Active Order

**Template**

[cpq-total-card (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_total_card__template_.htm&release=264.0.0&type=5 "The cpq-total-card template provides the text and buttons, as well as their styling, for the total bar in the cart.")

**Actions**

- For an Opportunity, Create Quote.
- For a Quote, Create Order.
- For an Order, Create Assets.

**Flyout**

None

**Conditions**

- \['ObjectType'\] = 'Opportunity'
- \['ObjectType'\] = 'Quote'
- \['ObjectType'\] = 'Order'

**Image**

![The Total bar, with Recurring Total, One Time Total, and Total values and a Create Assets button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_totalbar.jpg)