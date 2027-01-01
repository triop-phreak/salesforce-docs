---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10c726108212cb5754dfc8d1f9ea6970f7a8a4a6d8adfa9dcc6d67b0b24fd3d7
title: Access Agentforce Studio and the New Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_builder_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_builder_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee046f0a15c95cbc7af5cd835a0d0c5c0ed41c5b6e42e144968b3988975a5787
description: The Agentforce Studio app is the home of the new Agentforce Builder and a central hub for building, testing, and monitoring your agents. By default, Agentforce Studio is available in the App Launcher to all users in orgs with access to Agentforce. Each feature within Agentforce Studio requires its own permissions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Access Agentforce Studio and the New Agentforce Builder

The Agentforce Studio app is the home of the new Agentforce Builder and a central hub for building, testing, and monitoring your agents. By default, Agentforce Studio is available in the App Launcher to all users in orgs with access to Agentforce. Each feature within Agentforce Studio requires its own permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

To access the new Agentforce Builder, from the App Launcher, find and select **Agentforce Studio**, and then click **Agents**. All users with access to Agentforce Studio can see the Agents tab. To see the Agents list view and access Agentforce Builder:

- [Einstein must be enabled for the org.](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&release=264.0.0&type=5 "Set up Einstein generative AI to get access to powerful generative AI features.")
- The user must have the Manage AI Agents permission.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip Because the new Agentforce Builder lives outside of Setup, you can empower users across your business to build agents without granting admin-level permissions—just assign the Manage AI Agents permission.

Users with this permission can manage, activate, and deactivate agents, customize subagents and actions, and monitor agent activity. Assign this permission only to users who require org-wide management access to all agents.

To manage user access to the Agentforce Studio app, [manage user profile assignments for the app in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_customize.htm&type=5&language=en_US).

## Troubleshooting Access to Agentforce Studio

If the Agentforce Studio app isn’t visible to you or another user, try these troubleshooting steps.

- [Verify the visibility and settings for the app in Lightning App Builder.](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_customize.htm&type=5&language=en_US)
    - App Manager list view: In the row for Agentforce Studio, make sure that the app is visible in Lightning Experience.
    - App Settings | Navigation Items: Make sure that Agentforce Studio is a selected item.
    - App Settings | User Profiles: Make sure that the user’s profile is a selected profile.
- From the App Menu page in Setup, verify that the app is visible in the App Launcher. If the app is listed as Hidden in App Launcher, select **Show in App Launcher**.
- Verify the visibility settings for the user’s profile. From the Profiles page in Setup, select the user’s profile.
    - Custom App Settings: Make sure that Agentforce Studio is visible. (If you're using [the enhanced profile user interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_about_enhanced_ui.htm&type=5&language=en_US), the setting is under Assigned Apps.)
    - Tab Settings: Make sure that Agentforce Studio is Default On. (If you're using [the enhanced profile user interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_about_enhanced_ui.htm&type=5&language=en_US), the setting is under Object Settings.)

- **[Explore Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_tour.htm&release=264.0.0&type=5)**  
    Agentforce Builder is where you build, customize, and test predictable, context-aware agents. Learn about the intuitive text editor interface, built-in AI assistance, and more.
- **[Explore the Legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_explore.htm&release=264.0.0&type=5)**  
    The Legacy Agentforce Builder is a visual workspace for creating, customizing, and managing agents that support both employee and customer use cases. Use the builder to create agents for helpdesk, deal support, or product assistance and define how they communicate and perform actions. The builder provides a unified workspace for streamlined configuration and testing.