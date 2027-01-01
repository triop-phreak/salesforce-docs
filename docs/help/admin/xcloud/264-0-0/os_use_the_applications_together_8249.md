---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a96406ffea13c371bde743fe8632d60992d69f1d406b4d4cf819b7777ea321d8
title: Use the Applications Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_the_applications_together_8249.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_the_applications_together_8249.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92144bae5d78d24698e3fb29d0a4a350bb7ba222b0b3c3dc76423f60a1bdc57e
description: Use the Omnistudio applications together. Create guided interactions with Omniscripts; get and post data with Omnistudio Data Mappers and Integration Procedures; and display data and launch actions with Flexcards.
products:
  - Omnistudio
release: "264"
---
# Use the Applications Together

Use the Omnistudio applications together. Create guided interactions with Omniscripts; get and post data with Omnistudio Data Mappers and Integration Procedures; and display data and launch actions with Flexcards.

Here's an example of Flexcards, Omniscripts, and Data Mappers used together to:

- Display and provide a context for information and actions
- Complete a guided process
- Retrieve the correct data for the process

The agent views order-related information and actions contained in the card. When the agent clicks the new order link on the card, an Omniscript launches to begin a guided process for purchasing products. Omniscript uses a Data Mapper to get a list of products for display. Then the agent can choose one or more products for purchase. When the purchasing process ends, the Omniscript returns the agent to the view that includes the Orders card.

![Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/useappstogether.png)