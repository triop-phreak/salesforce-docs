---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27caebf63037fa85b009d2920459c1f9e87a028afb760cd7d2d61d3e453c3096
title: Showcase Products and Services with WhatsApp Carousel Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_whatsapp_carousel_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_whatsapp_carousel_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 218d8ab2f59aef0d837d40971d1af15e1e38030d6ded5c964effe34d66354674
description: Create carousel templates to send interactive, horizontally scrollable cards to customers on WhatsApp. You can use media card carousels with image or video headers and action buttons for in-chat browsing and ordering. A carousel contains between two and 10 cards, and agents send them during messaging conversations on both UCP and Enhanced WhatsApp channels.
products:
  - Cross Cloud
release: "264"
---
# Showcase Products and Services with WhatsApp Carousel Templates

Create carousel templates to send interactive, horizontally scrollable cards to customers on WhatsApp. You can use media card carousels with image or video headers and action buttons for in-chat browsing and ordering. A carousel contains between two and 10 cards, and agents send them during messaging conversations on both UCP and Enhanced WhatsApp channels.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Digital Engagement add-on.

**Why:** Carousel templates deliver rich, visual content for a range of customer interactions:

- Display product recommendations, promotional offers, or best sellers with images and direct action buttons.
- Share travel packages, hotel options, or appointment slots with interactive booking buttons.

**How:** In Setup, go to the Messaging Components page and create a notification component. Click **Add Format**, select **External Template**, and link it to your WhatsApp Business Account. Select the **Marketing** category and choose the category as a media card. Define between 2 and 10 cards, each with an image or video header, body text, and up to two buttons including quick reply, phone number, or URL buttons. All cards in a carousel must share the same component structure for consistent display. Activate the template to submit the template to Meta for approval. After Meta approves the template, you can start using the template.

#### See Also

- [_Salesforce Help_: Create WhatsApp Carousel Templates](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_carousel_templates.htm&type=5&language=en_US)