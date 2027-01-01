---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70f060e40a570b33756fb2c5e2df8c9e414cbdbdf0a95eec99b06303a71c324a
title: Add an Image Carousel Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_add_an_image_carousel_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_add_an_image_carousel_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebbf1c937e8f2a77b0466ca235b561d813e8b9f585af77b07d4f4a12473ea6b0
description: Use Content Builder to add an image carousel block to your content.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add an Image Carousel Block

Use Content Builder to add an image carousel block to your content.

The Image Carousel block allows you to add blocks of up to ten rotating images. You can set these images to auto-rotate every 7.5 seconds. Navigation arrows and radio indicators allow the recipient to manually rotate through the images.

1. Drag the Image Carousel block to a content area.
2. Click the block to edit.
3. Add an image by clicking **Browse** or inserting a URL.
4. Add alt text that describes the appearance and function of the image for recipients who use assistive technology to view the email.
5. If necessary, add a link, then complete Image Settings.
6. To add more images, click **Add Image**
7. If needed, complete options on the Block Settings tab.
8. Click **Done Editing** or **Save**.

Interactive Image Carousel Block Email Client Support

- Apple mail iOS
- Apple mail Mac
- Outlook Mac
- Outlook webmail\*
- Outlook iOS app\*
- Outlook Android app\*
- Outlook progressive web app\*
- Yahoo\*
- AOL\*
- Samsung\*
- Thunderbird\*
- Freenet webmail\*
- Freenet on iOS
- Fastmail webmail\*
- Fastmail Android\*
- Fastmail iOS\*
- GMX iOS app
- [web.de](http://web.de) iOS app
- [mail.com](http://mail.com) iOS app
- Edison iOS
- Edison Android
- QQ mail Android

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)

Note Some email clients don’t support the auto-rotate animation.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_important.png)

Important Outlook Windows app and Gmail aren’t supported. Consult [this third-party, open-source resource](https://www.caniemail.com/features/css-pseudo-class-checked/) for more information. Email clients that don’t support the carousel show the first image, including the same alt text and link, if added.

The carousel is fully usable with a keyboard input. Users can tab to the carousel, then move left and right with the left and right arrow keys. Focus indicators show which slide is selected. The carousel also works with a screen reader. Users can focus on the carousel and move left and right to select a slide. However, this behavior is described as radio buttons along with the associated alt text of the image, rather than as slides on the carousel. If a user has set their system preferences to say that they prefer reduced motion on the screen, the animation of looping through all images in the carousel doesn’t play.