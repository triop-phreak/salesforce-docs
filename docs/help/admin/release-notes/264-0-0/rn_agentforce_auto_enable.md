---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31aabb0de515c22712c8556f8221354a71cba31c5b061847c54047f15eea717f
title: Agentforce Platform Enabled by Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_auto_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_auto_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c302326669ef8676964f1d41d9774193b6ebead832f75b1f3502737b43894a4
description: In Winter ’27, the Agentforce platform is enabled by default for all orgs with Agentforce access, as granted by SKUs, licensing, and editions. New orgs are enabled at creation, and existing orgs have been auto-enabled. The Agentforce setting has been removed from the Agentforce Agents page in Setup, so you can build, test, and deploy agents with one less step. The platform is enabled at no additional cost and there are no changes to billing.
products:
  - Cross Cloud
release: "264"
---
# Agentforce Platform Enabled by Default

In Winter ’27, the Agentforce platform is enabled by default for all orgs with Agentforce access, as granted by SKUs, licensing, and editions. New orgs are enabled at creation, and existing orgs have been auto-enabled. The Agentforce setting has been removed from the Agentforce Agents page in Setup, so you can build, test, and deploy agents with one less step. The platform is enabled at no additional cost and there are no changes to billing.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Setup for AI agents is available on the desktop site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This change doesn't apply to Government Cloud. To enable the Agentforce platform, Government Cloud customers turn on the Agentforce setting from the Agentforce Agents page in Setup.

**When:** The Agentforce platform is automatically enabled in new orgs created in Winter ʼ27. Agentforce has been enabled in all existing orgs and the Agentforce setting has been removed as of the week of November 16, 2026.

**How:** If Einstein generative AI is enabled in your org, admins have immediate access to Agentforce Builder. To give other users access, assign the Manage AI Agents permission.

We continue to offer these controls to manage access to Agentforce.

- Agentforce requires Einstein generative AI to be enabled in your org. To turn off the Agentforce platform, in Setup, turn off the Einstein setting on the Einstein Setup page.
- When the Agentforce platform is enabled, all admins have access to Agentforce Studio, Agentforce Builder, and analytics and observability features. For all other users, access is managed with user permissions.
- Individual Agentforce agents are only available to end users when the agent is active. You can activate or deactivate an agent in Agentforce Builder. Access to some agents, such as Agentforce Employee agents, is also managed with user permissions.

#### See Also

- [_Salesforce Help_: Access Agentforce Studio and the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_studio.htm&language=en_US)
- [_Salesforce Help_: Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US)