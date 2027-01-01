---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c02e2ca0143d4de399fc5d72630585e5d13630ec2dd621b380a65b410a227e64
title: Send a Message to a Contact
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gc_send_a_message_to_a_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gc_send_a_message_to_a_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c6c91a67f9f425dbd181b319d51dee3ae0caaf540a3c65c077c663e554b1be8
description: Use the Outbound message template in GroupConnect to send a message to a contact.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send a Message to a Contact

Use the Outbound message template in GroupConnect to send a message to a contact.

Include this content when you edit your messages by clicking **Add Content**:

- Text + Emoji: Includes all characters specified by the UTF-8 standard. The LINE app allows up to 1024 characters per message.
- Media: Includes images stored in your portfolio. The LINE app allows JPEG images up to 200 KB.
- Rich Message: Includes a combination of images and URLs and text for mobile devices that do not support rich messages. Use AMPscript to customize links.
- Sticker: Includes images provided by the messaging app.
- Dynamic Image: Includes a message pulled from a data extension via AMPscript or a URL. This feature allows you to include images in your message based on contact attributes. The maximum size for the image used in the message is 1024 by 1024 pixels and must be JPEG. The maximum size for the image used in the preview is 240 by 240 pixels and must be JPEG.

1. Enter a name for the message.
2. Select the account.
3. Select the send method.
4. Select and enter the content for the message.
5. Move to the next page.
6. Select the contacts to send the message to.
7. Move to the next page.
8. Send or schedule the message.