---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fca1e1c7fb78c0ff737fc01b7f4eeb8c4b0fcb4924cc60bf25087f166063e957
title: Respond Automatically to Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gc_respond_automatically_to_an_incoming_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gc_respond_automatically_to_an_incoming_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa1c1c556487995813f2de7b87a2a55ecc2289fef77e85c7c55b9255310386b1
description: Use the Response message template in GroupConnect to create an automatic response message for incoming messages from your contacts.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Respond Automatically to Messages

Use the Response message template in GroupConnect to create an automatic response message for incoming messages from your contacts.

Use the Response message template to create an automatic response message for incoming messages from your contacts. Set a fixed response based on rules you assign in the template. You can define up to 50 responses. As soon as GroupConnect identifies a keyword in the incoming message that matches a keyword in one of the responses, that response is triggered. GroupConnect does not continue to look for matches in the rest of the possible response messages.

Include this content when you edit your messages by clicking Add Content:

- Text + Emoji: Includes all characters specified by the UTF-8 standard. The LINE app allows up to 1024 characters per message.
- Media: Includes images stored in your portfolio. The LINE app allows JPEG images up to 200 KB.
- Rich Message: Includes a combination of images and URLs, as well as text for mobile devices that do not support rich messages. Use AMPscript to customize links.
- Sticker: Includes images provided by the messaging app.
- Dynamic Image: Includes a message pulled from a data extension via AMPscript or a URL. This feature allows you to include images in your message based on contact attributes. The maximum size for the image used in the message is 1024 by 1024 pixels and must be JPEG. The maximum size for the image used in the preview is 240 by 240 pixels and must be JPEG.

1. Enter a name for the message.
2. Select the account.
3. Set the rules for when the message is sent.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_tip.png)
    
    Tip Set more specific rules higher in priority than general rules because GroupConnect sends the response associated with the first rule that matches an inbound message.
4. Add the response message for each rule.
5. Edit the error message.
6. Move to the next page.
7. Review and activate the message.