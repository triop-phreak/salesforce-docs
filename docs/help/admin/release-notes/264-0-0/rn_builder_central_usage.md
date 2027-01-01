---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cb5d58f6e3d2a0a3473f3dc59e9c0d6102fd148f1237a67694c2d1cb8088709
title: Build and Deploy Apps, Sites, Flows, Agents, and More by Describing Them in Natural Language With Builder Central (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_builder_central_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_builder_central_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 534815fa4588c9a72b074916bfd1351f6929cdee0cbfefd02644060eb501e9f6
description: Describe what you want to build in plain language. Builder Central uses your description to create or update apps, agents, Lightning Apps, LWCs, flows, and more. Every org gets a free daily allocation, so your team can start building right away without Einstein or a paid license. When you need more capacity, extend your usage with one of two paid-plan options.
products:
  - Cross Cloud
release: "264"
---
# Build and Deploy Apps, Sites, Flows, Agents, and More by Describing Them in Natural Language With Builder Central (Generally Available)

Describe what you want to build in plain language. Builder Central uses your description to create or update apps, agents, Lightning Apps, LWCs, flows, and more. Every org gets a free daily allocation, so your team can start building right away without Einstein or a paid license. When you need more capacity, extend your usage with one of two paid-plan options.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Developer, and Partner Developer editions.

**When:** This functionality is available starting on December 8, 2026.

**Why:** Until now, creating an app, website, or an agent meant hopping between tools and tracking down where each piece of metadata lives. Builder Central brings the whole build into one place: you describe what you need, approve the plan, review what's built, and then test it in a preview before you publish and deploy to production.

Builder Central offers three usage options. You start on the free daily allocation, and can choose to move to a paid-plan option when the free allocation runs out.

- **Free daily allocation:** Each org gets 50 requests or 1 million tokens per day, whichever limit it reaches first. All Builder Central users in the org share the allocation, and it resets every 24 hours.
- **Flex Credits:** When the free allocation runs out, users confirm that they want to continue on the org's Flex Credits, where they pay based on token usage.
- **Unmetered Access:** Each licensed user switches automatically to a monthly allowance of up to 3,500 requests or 50 million tokens, whichever limit it reaches first. The allowance belongs to that user and isn't shared with the org. Unmetered usage doesn't consume Flex Credits

**How:** If you used the beta version of Builder Central, turn it on again for the generally available release.

Go to the **Builder Central** page in Setup and turn on Builder Central. You don’t need Einstein to use the included free daily allocation. To use paid options, turn on Einstein and assign the Agentforce Developer and Admin Tools permission set and licenses. Also, to use the Unmetered license option, create a custom permission set in addition to the licenses and permission sets required for Flex Credits.

Alternatively, with assigned permissions, enable Builder Central directly from the App Launcher. From the App Launcher, find and select **Builder Central**, review the terms of use, and turn on **Grant Access**. You can also turn on Builder Central from Setup.

From there, you can:

- Use Builder Central to visualize more than 25 other metadata types, such as custom labels, custom tabs, and remote site settings, in addition to data models, agents, flows, and permission sets. Open them from the **Explorer** panel.
- Use Builder Central’s visual editing features, the streamlined property panel and redesigned input fields that make it easier to refine on-screen elements. The property panel now shows only the properties relevant to the selected element, with clearer style choices and intuitive fields for precise design adjustments.
- Deploy your app or agent to another sandbox or to a production org from the same place where you build it. Ask the agent in the chat or use the **Publish** menu, and Builder Central deploys your published changes without you leaving your org.
- Track Chats from the Builder Central Home Page. The Chat list in the sidebar shows whether the Builder Central agent is working on your prompt, has a new reply, needs input, or encountered an error, so you don't have to open chats one at a time to check status. When the sidebar is collapsed, a badge shows how many chats need your attention.

#### See Also

- [_Salesforce Help_: Builder Central Usage, Billing, and Licenses](https://help.salesforce.com/s/articleView?id=platform.usage_billing.htm&language=en_US)
- [_Salesforce Help_: Builder Central Overview](https://help.salesforce.com/s/articleView?id=platform.builder_central_get_started.htm&language=en_US)