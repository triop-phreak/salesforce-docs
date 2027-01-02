---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1df1d1c461c11715814767613fca2a2865e46dede84c66f5c809bae131fda2bd
title: Specify Chat Images
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/embedded-services-web-dev-guide/guides/embedded-services-web/snapins-web-set-chat-images.md
canonical_url: https://developer.salesforce.com/docs/service/embedded-services-web-dev-guide/guide/snapins-web-set-chat-images.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd23e84531aee7354e587eefd960dd1ccfe2420e3d651e4de90c97e2b0f0053e
products:
  - Service Cloud
---



# Specify Chat Images

Use your own images for the pre-chat banner, header logo, waiting state image, and the agent and Einstein Bots avatars. We recommend adding your images in Embedded Service setup, but you can use these settings to override what you created in setup.

**important:** The legacy chat product is in maintenance-only mode, and we won't continue to build new features. You can continue to use it, but we no longer recommend that you implement new chat channels. Instead, you can modernize your customer communication with [Messaging for In-App and Web](https://help.salesforce.com/s/articleView?id=service.miaw_intro_landing.htm&type=5). Messaging offers many of the [chat features that you](https://help.salesforce.com/s/articleView?id=service.miaw_chat_vs_messaging.htm&type=5) love plus asynchronous conversations that can be picked back up at any time.


If the images are hosted in the same repository as the web page where you add the chat window, you can use either the relative URL paths and names or full URLs. If the images are hosted elsewhere, use the full URLs.

Before customizing the code, upload the image files that you want to use in the chat window. Create your images in `.png` format and use the recommended sizes to ensure that the images don’t become distorted during the chat experience.

## Pre-Chat Banner

`embedded_svc.settings.prechatBackgroundImgURL = "..."`

Specify a URL to set an image in the pre-chat form below the header and above the fields.

**tip:** We recommend an image that’s 320x100 pixels.

## Logo for Header and Minimized Chat

`embedded_svc.settings.smallCompanyLogoImgURL = "..."`

Specify a URL to set the logo for the chat header and minimized chat.

**tip:** We recommend a logo that’s 36x36 pixels.

## Waiting State

`embedded_svc.settings.waitingStateBackgroundImgURL = "..."`

Specify a URL to set the background image when the chat is in a waiting state.

**tip:** We recommend an image that’s 250x60 pixels.

## Agent Avatar

`embedded_svc.settings.avatarImgURL = "..."`

Specify a URL to set the image of the agent that appears during pre-chat and chat. If your chat window uses an automated invitation, this image appears in the top left of the invitation with the default HTML and CSS in the snippet.

**tip:** We recommend an image size that’s 40x40 pixels.

## Einstein Bots Avatar

`embedded_svc.settings.chatbotAvatarImgURL = “...”`

Specify a URL to set the avatar image that appears when the customer is chatting with a bot.

**tip:** We recommend an image size that’s 40x40 pixels.

