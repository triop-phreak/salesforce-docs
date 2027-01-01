---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bbc29a400b712832fdc8821bde7682a66efe5178fc3e63daf8121da913b472d
title: Create LINE Carousel Messages in Content Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_create_line_carousel_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_create_line_carousel_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc522e5457b4dc5649b3d743a735c25da05159140c8471469d093a2331acfb6c
description: A carousel message is a LINE message that can include 10 different messages within one carousel. To create LINE messages, your account must have LINE channels enabled. To learn more about how to get LINE access and channels, contact your Salesforce account executive.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create LINE Carousel Messages in Content Builder

A carousel message is a LINE message that can include 10 different messages within one carousel. To create LINE messages, your account must have LINE channels enabled. To learn more about how to get LINE access and channels, contact your Salesforce account executive.

1. In Content Builder, click **Create**, and then select **Chat Messaging** and **LINE Message**
2. Select **Carousel** and click **Select**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_important.png)
    
    Important You can add up to 10 messages within one carousel, but all messages in a carousel must have the same number of images, buttons, and fields.
3. To add an image, on the Content tab, click **Browse** or add a URL.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note Use a JPEG or PNG image. The image URL maximum is 1,000 characters.
4. Add a title to your message. The maximum character count for the title is 40.
5. Enter your message. The maximum character count for messages is 60 characters.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note You can use AMPscript in all message fields. AMPscript doesn’t count toward the character limit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note If the height limitation is exceeded, the lower part of the text display area gets cut off. For this reason, depending on the character width, the message text may not be fully displayed even when it is within the character limits.
6. Add buttons to your message. Buttons can take users to a specified URL. Each message must have one button and can have a maximum of three buttons
    1. Add labels for each button. Button label maximum is 20 characters.
    2. Add a behavior for each button.
    3. Add the URL that the button takes users to when they click. The Button Action URL maximum is 1,000 characters.
7. To select your background color for each message, click the **Design** tab and choose your color from the dropdown. You can also enter a hex code.
8. To configure layout and image settings, click the gear icon, make changes, and click **Done**.
9. To add another message to the carousel, click **+**.
10. For a subscriber-level preview for your message, click **Subscriber Preview**.
11. Click **Save**.