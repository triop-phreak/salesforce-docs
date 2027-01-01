---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ab0d6dfd0ce1cd2557fb75121d7974cf1b14874ccaca64ba3bf9efa328b5a50
title: Track Chat Status and Notifications in Builder Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/track_chat_status_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.track_chat_status_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50dd9b12a42a03af010c49b7623238c6d3bb223c4f9960bf7e1d72c546353d91
description: See where each chat stands without opening chats one at a time. While the Builder Central agent works on your prompts in the background, the chat history panel in the sidebar shows the status of each chat. Also, see browser notifications for any updates on your work.
products:
  - Platform
release: "264"
---
# Track Chat Status and Notifications in Builder Central

See where each chat stands without opening chats one at a time. While the Builder Central agent works on your prompts in the background, the chat history panel in the sidebar shows the status of each chat. Also, see browser notifications for any updates on your work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

- Working—Three animated dots mean that the Builder Central agent is still working on your prompt.
- New reply—A blue dot and a bold project name mean the agent has finished and its response is ready for you to review.
- Needs your input—An orange icon with a question mark means the agent needs your input before it can continue.
- Something went wrong—A red icon with exclamation means that some error occurred, or the session was timed out.

To see a chat's status in words, hover over its indicator. After you open the project, the indicator clears. When you collapse the sidebar, the sidebar menu icon shows a badge with the number of chats that need your attention.

Builder Central sends browser notifications to keep you updated on your project, even when you're working in another tab. You get notified when the agent needs your input to continue building and when a publish to your production or sandbox org finishes, fails, or ends with a result you should check. Each notification shows your project name and the org that it applies to. When a notification asks for input or reports a problem, go back to your project to take action.