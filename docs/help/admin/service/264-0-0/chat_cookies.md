---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8d4590adb36e40f4253e1add061f23e3200f523b39fd54bdf3af8b80f957a4b
title: Chat Cookies in Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/chat_cookies.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.chat_cookies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b3bfaedd29f68062e7a35ffa9a6f756f932f9b776ef22e3ee3f8cafa5b0cb9e
description: Chat in Service Cloud uses cookies to improve functionality and accelerate processing times. By saving a user’s settings, cookies can enhance the user’s experience and the Chat performance.
products:
  - Service Cloud
release: "264"
---
# Chat Cookies in Service

Chat in Service Cloud uses cookies to improve functionality and accelerate processing times. By saving a user’s settings, cookies can enhance the user’s experience and the Chat performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

Salesforce doesn’t currently provide out-of-the-box functionality for end-user cookie consent management for Chat. The platform is compatible with many existing third-party solutions. We recommend that you work with you internal IT teams or consult your implementation partners to identify the right solution for your organization’s needs.

Chat collects two different types of cookies:

- Required: Strictly necessary for the website to work correctly.
- Functional: Used for analytics and performance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note While Chat can run without the use of functional cookies, site functionality can be reduced, depending on the cookie’s purpose. You can use your consent manager to [provide users the ability to opt in or opt out of optional cookies](https://developer.salesforce.com/docs/atlas.en-us.live_agent_dev.meta/live_agent_dev/live_agent_deployment_api_code_sample.htm).

The following table describes the Chat cookies collected by Salesforce.

   
| Cookie Name | Duration | Cookie Type | Description |
| --- | --- | --- | --- |
| `"liveagent_invite_rejected_"+this.buttonId` | Session | Required | Remembers the rules set by an admin to hide a chat invite button after a visitor accepts or rejects it. Without the cookie, the button repeatedly appears when triggered. |
| `liveagent_sid` | Session | Functional | Captures a unique pseudonymous ID when a user requests a chat during an active session. Agent won’t know if a user is browsing to offer specific advice without the cookie. |
| liveagent\_chatted | Session | Functional | Captures where a user requests a chat during an active session. Agent won’t know where a user is browsing to offer specific advice without the cookie. |
| `liveagent_vc` | 1 year | Functional | Counts a user’s distinct browsing sessions on your website after closing previous sessions. Agent won’t see this information without the cookie. |
| `liveagent_oref` | 1 year | Functional | Captures how visitors arrive at your website from either search results or affiliate links. This information won’t be available to agents without the cookie. |
| `liveagent_ptid` | 1 year | Functional | Links previous chats and transcripts from a single visitor. For chats without this cookie, new LiveChatVisitor records or a new LiveChatTranscript are created each time for the same visitor. |

#### See Also

- [Embedded Chat Cookies](https://help.salesforce.com/s/articleView?id=service.embedded_chat_cookies.htm&release=264.0.0&type=5 "Embedded Chat uses cookies to improve functionality and accelerate processing times. By saving a user’s settings, cookies can enhance the user’s experience and the performance of your Embedded Service.")