---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7baf76690c4c7514dd70ba209a8fc0d1c59ea3919be896873927342a8d8d7d4c
title: Prompt a Contact to Follow Your Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gc_prompt_a_contact_to_follow_your_account_and_send_attribute_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gc_prompt_a_contact_to_follow_your_account_and_send_attribute_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b1b3828f0666c84b627b2710d3eec39941792dafbb9254beea5db6c0e0b404
description: Steps to prompt a contact to follow your account and send attribute information using the Follow template in GroupConnect. You can use only one active follow message per account. To use another follow message, inactivate the current follow message. Any user who follows your account sees these messages.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Prompt a Contact to Follow Your Account

Steps to prompt a contact to follow your account and send attribute information using the Follow template in GroupConnect. You can use only one active follow message per account. To use another follow message, inactivate the current follow message. Any user who follows your account sees these messages.

Include this content when you edit your messages by clicking **Add Content**:

- Text + Emoji: Includes all characters specified by the UTF-8 standard. The LINE app allows up to 1024 characters per message.
- Media: Includes images stored in your portfolio. The LINE app allows JPEG images up to 200 KB.
- Rich Message: Includes a combination of images and URLs and text for mobile devices that do not support rich messages. Use AMPscript to customize links.
- Sticker: Includes images provided by the messaging app.
- Dynamic Image: Includes a message pulled from a data extension via AMPscript or a URL. This feature allows you to include images in your message based on contact attributes. Dynamic Image allows a maximum image size of 1024 by 1024 pixels in JPEG format. The preview allows a maximum image size of 240 by 240 pixels in JPEG format.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note When you create a data extension to use with this message, set all fields to not require values. Multiple required fields cause an error in saving records.

1. Enter a name for the message.
2. Select the account.
3. Edit the follow confirmation message. This message lets subscribers know that they subscribed successfully.
4. Select the attribute to capture.
5. Edit the message used to capture the attribute.
6. Edit the error message to display if there is an issue capturing the attribute.
7. Select additional attributes to capture.
8. Edit the attribute capture confirmation message.
9. Move to the next page.
10. Review and activate the message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note If a contact responds with a sticker instead of with text, the message pauses until it receives a text response or the message conversation times out. Because emojis use standard text characters interpreted by browsers and programs, GroupConnect stores these values as a valid response. You can filter on emoji values as part of your messaging activities.

#### See Also

- [Add Contacts to GroupConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_gc_add_contacts.htm&release=264.0.0&type=5 "Add GroupConnect Contacts to your LINE Address ID.")