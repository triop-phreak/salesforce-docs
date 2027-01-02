---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4db7fd05961a205f84e8a1672a7a4c257a6cba3cfad1214045aa2e9e01884a4b
title: Untitled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-conversation-client/accsdk/guides/files/acc-sdk-integrate-with-external-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-integrate-with-external-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1a79886d876e1a856409d362678139a87099980d2069fcc0ee0e44b5cfa81f1
products:
  - Agentforce
---
## Integrate Agentforce Conversation Client Web SDK with External Apps

To integrate this conversational experience into custom external web applications, developers use the Agentforce Conversation Client Web SDK. The SDK abstracts away the complexities of real-time Employee Agent connectivity, enabling complex rich UI and granting developers granular control over the ACC UI.

### When to Use the Agentforce Conversation Client Web SDK

Review these guidelines to determine if this is the correct integration path for your project:

- **External Applications**: Use the ACC Web SDK if you are integrating a conversational Employee Agent into an external website or custom frontend hosted outside of Salesforce. This SDK provides standard ACC UI features out of the box, such as streaming text, feedback, brand styling and theming.
- **Headless Integrations**: Don’t use the ACC Web SDK if you are building a purely headless Employee Agent integration, such as an Employee Agent that runs via SMS, WhatsApp, or a custom native mobile implementation.

---

#### See Also

[Agentforce Conversation Client Web SDK](https://developer.salesforce.com/docs/platform/accsdk/guide/acc-sdk-overview.md)
