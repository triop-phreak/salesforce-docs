---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 989a8bf06f00f785a3ac40b129bea9c521129ac6e5e1abda6a15fa56672954e3
title: Create Multi-Content LINE Messages in Content Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_create_multi_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_create_multi_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e09c6aa4ed9443a8936d2fd1a4abfdf7756e6179ffe395210dfb210b6a9540d
description: Create multi-content messages in Content Builder and use them in your Journey Builder sends. A multi-content message includes a single video, image, audio, or text message or up to five of these elements in one message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create Multi-Content LINE Messages in Content Builder

Create multi-content messages in Content Builder and use them in your Journey Builder sends. A multi-content message includes a single video, image, audio, or text message or up to five of these elements in one message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)

Note To create LINE messages, your account must have LINE channels enabled. To learn more about how to get LINE access and channels, contact your Salesforce account executive.

Create a Multi-Content Message LINE Activity in Journey Builder

1. In Content Builder, click **Create**, and then select **Chat Messaging** and **LINE Message**
2. Select **Multi-Content Message** and click **Select**.
3. Click **Add Content** and choose the element you want to add. You can add up to 5 elements to your message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note If you use AMPscript in media URL fields, verify in Subscriber Preview that it renders a URL.
    
    - To add a text message, click **Text** and insert your message.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note The maximum character count for messages is 2,000 characters.
    - To add an image, click **Browse** or add a URL and enter alt text for your image.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note Use a JPEG image with a maximum 1024-px width. The image URL maximum is 1,000 characters.
    - To add a video, click **Browse** or add a URL. Do the same for the Preview field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note A wide or tall video can be cropped when played in some environments. It’s a best practice to keep your video files under 1 minute or 10 megabytes and to use a URL if the file is over 3 megabytes.
    - To add an audio file, click **Browse** or add a URL, and enter the required duration of your audio file.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note It’s a best practice to keep your audio files under 1 minute or 10 megabytes and to use a URL if the file is over 3 megabytes.
    - To add an Imagemap, select a layout and add a URL and behavior for each section of your layout.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
        
        Note Image must be 1040 x 1040 px.
    - To add a Sticker, select from sticker packages in the top row, and then select the individual sticker.
4. When you’re done entering the elements of your message, click **Save Message.**
5. For a subscriber-level preview for your message, click **Subscriber Preview**.
    
    This message can now be pulled into a Multi-Content Message LINE activity. See [Create the Multi-Content Message LINE Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_mcm_line_in_journey_builder.htm&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_important.png)
    
    Important Referencing other Content Builder content in blocks returns table and HTML wrappers instead of text. To reference this content, use code snippets. See [ContentBlockbyID](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-block-by-id.html).