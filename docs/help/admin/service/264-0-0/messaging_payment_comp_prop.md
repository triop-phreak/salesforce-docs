---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0282c06b771025a21e270d501e9f8f7d1128be7b9481ec6da8c0de7878beb10d
title: Payment Component Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/messaging_payment_comp_prop.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.messaging_payment_comp_prop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4179761b3de9cf624c087eeed6ba8c7dc31f551ad696c9a117855a88de0b152f
description: Use this table to fill WhatsApp payment component properties.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Payment Component Properties

Use this table to fill WhatsApp payment component properties.

 
| Property Name | Description |
| --- | --- |
| Footer (Optional) | The footer text (up to 60 characters) that shows in your message. |
| Country | Select the country for WhatsApp Pay. |
| Message Body | The body text (up to 1024 characters) that shows in your message. |
| Currency | Select the currency for processing payment. |
| Shipping Amount (Optional) | Select or enter the shipping amount. To dynamically populate this property value, create a custom parameter. |
| Merchant Name (Optional) | The merchant name. This property is mandatory if you’re using PIX for payment. |
| Header Text (Optional) | The message header that asks customers to make a payment. |
| Header Image (Optional) | The message header image that asks customers to make a payment. If you are using this property, make sure you also configure the Header Text property. |