---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34d5477b7bd14ee9bb05779a096de9b0ed2d5101648219e03306de418bcdde77
title: Open Links from ACC Web SDK Embedded Experiences in a New Browser Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_acc_embedded_experiences_open_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_acc_embedded_experiences_open_links.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3c2f549a43ac00c01b90dba371611334b8728c4e26b47ed9c0fa2ab7b57321c
description: Supported links in the Agentforce Conversation Client (ACC) Web SDK—such as hyperlinks with absolute or relative URLs—now open in a new browser tab. This update improves navigation for those links when developers integrate Agentforce Employee Agent (AEA) conversational experiences into external web applications.
products:
  - Cross Cloud
release: "262"
---
# Open Links from ACC Web SDK Embedded Experiences in a New Browser Tab

Supported links in the Agentforce Conversation Client (ACC) Web SDK—such as hyperlinks with absolute or relative URLs—now open in a new browser tab. This update improves navigation for those links when developers integrate Agentforce Employee Agent (AEA) conversational experiences into external web applications.

**Where:** This change applies to ACC Web SDK embedded experiences in external web applications.

**How:** No additional setup is required. When a user selects a hyperlink with an absolute URL or a relative URL in an ACC Web SDK embedded experience, the URL opens in a new browser tab.

**Note**: The ACC Web SDK is built on Lightning Out 2.0. Lightning Out 2.0 doesn't support page navigation for embedded LWC components. The `lightning/navigation` service isn't supported. For example, link to a record page with `/lightning/r/Account/001xx000003DGSWAA4/view` or to an external page with `https://www.example.com/help`.