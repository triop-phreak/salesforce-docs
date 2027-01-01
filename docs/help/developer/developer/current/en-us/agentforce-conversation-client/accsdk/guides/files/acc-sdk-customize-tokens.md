---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4074f9dae23327cf16db5d4ef96bed51f6ea59c829db6692cfebe2641f29366
title: Customize UI Style Tokens
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-conversation-client/accsdk/guides/files/acc-sdk-customize-tokens.md
canonical_url: https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-customize-tokens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc45d2636078b8c01733151ac0bdd529e490ad5f83b5115c998c95d0faa3a76d
products:
  - Agentforce
---
# Customize UI Style Tokens

The ACC UI is rendered inside an iframe. Custom CSS outside the iframe cannot style the ACC UI interior. To customize the interface, map standard styling rules by using the `styleTokens` object within your `agentforceClientConfig`. Style tokens are passed as strings. CSS color values, pixel values, and other CSS properties are all string values.

```javascript
import { embedAgentforceClient } from "@salesforce/agentforce-conversation-client";

const initializeClient = async () => {
  const { loApp } = await embedAgentforceClient({
    container: "#agentforce-container",
    frontdoorUrl: "<YOUR_FRONT_DOOR_URL>",
    agentforceClientConfig: {
      // IMPORTANT: agentId is required in all configurations
      agentId: "ADD EMPLOYEE AGENT ID HERE",
      renderingConfig: {
        styleTokens: {
          headerBlockBackground: "#0176d3",
          headerBlockTextColor: "#ffffff",
        },
      },
    },
  });
};
initializeClient();
```

## Supported Style Tokens

Supported style tokens are updated frequently. To ensure you use the most current token names and values for headers, message bodies, and input areas, refer directly to the [salesforce/agentforce-conversation-client](https://www.npmjs.com/package/@salesforce/agentforce-conversation-client) NPM Repository. Do not use hardcoded styling specifications in production without verifying them against the latest package release.

## Customize Images

The ACC Web SDK supports custom images for visual elements, providing additional branding flexibility for your conversational interface. This enhancement provides greater branding flexibility when you integrate Agentforce Employee Agent (AEA) conversational experiences into external web applications.

The ACC Web SDK supports customization of the following visual elements:

#### Floating button icon

Customize the icon for the Floating Action Button (FAB), which serves as the primary entry point for the Agentforce Conversation Client. This button appears in the bottom-right corner of the viewport when using floating mode.

![](https://developer.salesforce.com/media/acc-images/acc-fab.png '{"class": "image-md"}')

#### Header image

Customize the image displayed in the ACC UI header at the top of the conversation panel. This prominent branding area provides visual context for users throughout their interaction with the Agentforce Employee Agent.

#### Agent avatar

Customize the agent profile image that appears alongside agent messages in the conversation thread.

![](https://developer.salesforce.com/media/acc-images/acc-agent-avatar.png '{"class": "image-md"}')

The SDK uses your custom images in place of the default images for those visual elements.

**important:** Custom images must be available from Salesforce and publicly accessible so the ACC Web SDK can access them at runtime. For example, you can upload images to Salesforce CMS and make them publicly accessible.

Configuration properties are updated frequently. For the complete and most current property reference, see [salesforce/agentforce-conversation-client](https://www.npmjs.com/package/@salesforce/agentforce-conversation-client) NPM repository.

---

#### See Also

[ACC API for Lightning Experience](https://developer.salesforce.com/docs/platform/accsdk/guide/acc-api.md)
