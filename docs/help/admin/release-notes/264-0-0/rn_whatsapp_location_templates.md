---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a03bc3730a8bbf7872da64eb5c768d24539dce41af53d7a85ad6abc77e9e8ba2
title: Direct Customers to Your Locations with WhatsApp Location Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_whatsapp_location_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_whatsapp_location_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88ea825eb6a45e9f44f8c7c52b1ec42de99acc1ec9ae34ff23637917c11201e6
description: Add location headers to WhatsApp utility and marketing templates so your customers receive a clickable map view of any specified location. Businesses that offer ride-hailing, food delivery, or location-based services like ATMs and bank branches can guide customers directly from the conversation. Agents send location templates during messaging conversations on both Unified Conversation Panel (UCP) and Enhanced WhatsApp channels.
products:
  - Cross Cloud
release: "264"
---
# Direct Customers to Your Locations with WhatsApp Location Templates

Add location headers to WhatsApp utility and marketing templates so your customers receive a clickable map view of any specified location. Businesses that offer ride-hailing, food delivery, or location-based services like ATMs and bank branches can guide customers directly from the conversation. Agents send location templates during messaging conversations on both Unified Conversation Panel (UCP) and Enhanced WhatsApp channels.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Digital Engagement add-on SKU.

**How:** In Setup, go to the Messaging Components page and create a notification component. Select **External Template** as the format and link it to your WhatsApp Business Account. When creating or editing a WhatsApp template, select **Location** as the header type. Enter the latitude, longitude, address, and location name, or provide a map URL to auto-populate those fields. Submit the template to Meta for approval before activating the component. If the end user's device doesn't support location headers, the message falls back to a text version with the location name, address, and coordinates.

#### See Also

- [_Salesforce Help_: Create WhatsApp Location Templates](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_location_templates.htm&type=5&language=en_US)