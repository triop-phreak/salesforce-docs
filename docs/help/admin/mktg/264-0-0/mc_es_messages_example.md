---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12e88e11c77bcfa797c8ce2d02eeb935bfb3fe4d13163f65cf92d57f1e9b1072
title: Messages Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_messages_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_messages_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8d6ce3758a5e3bae1fafdae54cef1662bea1dd526852a950a58e97ee266eda2
description: A marketer at Northern Trail Outfitters sends a welcome email message to subscribers who opt in to the newsletter mailing list through their web page. The marketer creates a triggered email message interaction in Email Studio to automate the process.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Messages Example

A marketer at Northern Trail Outfitters sends a welcome email message to subscribers who opt in to the newsletter mailing list through their web page. The marketer creates a triggered email message interaction in Email Studio to automate the process.

1. The marketer creates email message content using the send wizard.
2. The marketer creates a send classification. The send classification contains the CAN-SPAM classification, sender profile, and delivery profile used for this triggered email interaction.
3. The marketer associates a send classification with the interaction. The marketer can still override the sender profile or delivery profile for this triggered email interaction.
4. The marketer also chooses the email to send when this interaction is triggered. The marketer can update a mailing list with subscribers who trigger this interaction and throttle sends through this interaction.
5. The marketer starts the email interaction to make it available to be triggered by customer activity.
6. The events that trigger this interaction are determined using the API. The marketer coordinates with their IT department to put the necessary API components into place for the triggered email interaction to work correctly.
    
    Now the interaction is available to send the email message when triggered. When a customer subscribes to Northern Trail Outfitters monthly newsletter via the website, they receive the welcome email.