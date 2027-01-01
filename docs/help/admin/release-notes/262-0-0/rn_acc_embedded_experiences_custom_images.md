---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 923440fb7868db95dfb62d38c1d8c8608945836631e64b46b7a780c434c241d6
title: Customize Images in ACC Web SDK Embedded Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_acc_embedded_experiences_custom_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_acc_embedded_experiences_custom_images.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01931a1b18f54b4e634f9c285b17b87b3dbdd282ea3d069198272dbfbc5f4486
description: Developers can customize supported visual elements in the Agentforce Conversation Client (ACC) Web SDK with their own images. This update provides more branding flexibility when developers integrate Agentforce Employee Agent (AEA) conversational experiences into external web applications.
products:
  - Cross Cloud
release: "262"
---
# Customize Images in ACC Web SDK Embedded Experiences

Developers can customize supported visual elements in the Agentforce Conversation Client (ACC) Web SDK with their own images. This update provides more branding flexibility when developers integrate Agentforce Employee Agent (AEA) conversational experiences into external web applications.

**Where:** This feature applies to ACC Web SDK embedded experiences in external web applications.

**How:** Upload your custom images as static resources on your Salesforce server. Then provide the static resource file paths to the ACC SDK configuration.

The ACC Web SDK supports customization of three visual elements:

- **Floating button icon**: Customize the icon for the Floating Action Button (FAB), the primary entry point for the Agentforce Conversation Client.
- **Header image**: Customize the image in the ACC UI header.
- **Agent avatar**: Customize the agent profile image that appears in the conversation.

The SDK uses your custom images in place of the default images for those visual elements.

![Floating button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_acc_fab.png)

![Header image and Agent avatar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_acc_agent_avatar.png)

**Note**: Custom images must be hosted as static resources on your Salesforce server so the ACC Web SDK can access them properly.

#### See Also

- [_Agentforce Developer Guide_: Agentforce Conversation Client Customize Images](https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-customize-tokens.html#customize-images)