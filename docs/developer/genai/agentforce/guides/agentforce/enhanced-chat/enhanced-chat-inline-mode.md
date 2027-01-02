---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54c5a33625671b1990f7cebcfae6c963f1ce2d37a5539863bab09753b5040da1
title: Inline Mode in Enhanced Chat v2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/enhanced-chat/enhanced-chat-inline-mode.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/enhanced-chat-inline-mode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85b921669beb1da9e41f8f00d169070b2f0e346e7abb527165d418152986ad16
products:
  - Agentforce
---
# Inline Mode in Enhanced Chat v2

Enhanced Chat v2 supports two display modes: **floating** and **inline**.

- **Floating (default mode)**: Floating mode represents a chat client that appears when the user clicks the Floating Action Button (FAB) located in the bottom-right corner of the screen.
- **Inline**: Inline mode renders the chat client directly within a specified target `<div>` element on the parent page. This mode allows the chat interface to appear seamlessly within your site’s layout. Inline mode fills the entirety of the target element. Optionally, the chat header can be toggled on or off in inline mode.

**note:** Inline mode is only available for Enhanced Chat v2 deployments. For more information, see [What’s Enhanced Chat v2?](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_v2_intro.htm&type=5).

For detailed setup steps on Enhanced Chat APIs, see [Get Started with APIs for Enhanced Chat](https://developer.salesforce.com/docs/service/messaging-web/guide/api-overview.html).

## Enable Inline Mode

1. From Setup, in the Quick Find box, enter `Embedded Service Deployments`, and select **Embedded Service Deployments**.
2. Click **Code Snippet**.
3. Add the code snippet to your web page where you will host the chat client.
4. Update `displayMode`. Optionally, disable the chat header or prevent the chat from launching automatically:

```
embeddedservice_bootstrap.settings.displayMode = 'inline';
embeddedservice_bootstrap.settings.headerEnabled = false; // Optional
embeddedservice_bootstrap.settings.disableInlineAutoLaunch = true; // Optional
```

By default, inline mode launches the chat automatically so that the target element renders content on page load. Set `disableInlineAutoLaunch` to `true` when you want the chat to open only in response to a user action, such as clicking a button on your page. Then, call the [`launchChat`](https://developer.salesforce.com/docs/service/messaging-web/guide/launch-chat.html) API from your click handler to start the chat when needed. For details, see the [`disableInlineAutoLaunch`](https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/settingsAPI.html#disableinlineautolaunch) setting reference.

5. Specify the target element where the chat client will be embedded:

```
const myElement = document.querySelector('.chat-container');
embeddedservice_bootstrap.settings.targetElement = myElement;
```

**note:** For other Enhanced Chat snippet settings, see the [settings object](https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/settingsAPI.html) reference.

## Configuration Troubleshooting

ECv2 validates your display mode and target element configuration. You may see console warnings if inline or floating modes are not configured correctly.

### Inline Mode Without Custom Target Element

If you receive a console warning that reads `displayMode is set to "inline" but targetElement is using the default (document.body). This will embed the chat into the entire page body`, you can use the example code to specify a custom container.

```
const myElement = document.querySelector('.chat-container');
embeddedservice_bootstrap.settings.targetElement = myElement;
embeddedservice_bootstrap.settings.displayMode = 'inline';
```

### Floating Mode With Custom Target

If you receive a console warning that reads `targetElement is set to a custom element but displayMode is not set to "inline". In floating mode, the chat button will float within the specified container`, there are two potential solutions.

1. Fully embed the chat by setting the mode to inline: `embeddedservice_bootstrap.settings.displayMode = 'inline';`.
2. Allow the chat to float in the default location by removing the custom `targetElement` setting.
