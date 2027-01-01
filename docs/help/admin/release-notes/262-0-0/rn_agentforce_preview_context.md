---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c1cd4312d5a8b83d25580c4c8bdf02122fc21a73559bd5ca9a376b7bff7fe19
title: Set Context Variables Faster for More Accurate Agent Previews
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_preview_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_preview_context.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 550cd458449751b9b879010e08e7997beb46cb8aab776262598cd7c11b9c9203
description: When you preview an agent, it’s easier to find where to set initial variables so your agent’s preview behavior accurately reflects your user’s context. Previously, you viewed and edited variable values in the Variables tab in the bottom panel, next to Trace. Now you set and override variable values in the new Context Variables tab, which is more discoverable at the start of a session. We’ve also added an icon to warn you when your agent uses a linked variable that’s set for you in production, but isn’t set in preview—for example, a value that’s filled from the Messaging Session object when your agent is live on a Messaging channel. To track variable values throughout the session, you can still use the Variables tab in the bottom panel.
products:
  - Cross Cloud
release: "262"
---
# Set Context Variables Faster for More Accurate Agent Previews

When you preview an agent, it’s easier to find where to set initial variables so your agent’s preview behavior accurately reflects your user’s context. Previously, you viewed and edited variable values in the Variables tab in the bottom panel, next to Trace. Now you set and override variable values in the new Context Variables tab, which is more discoverable at the start of a session. We’ve also added an icon to warn you when your agent uses a linked variable that’s set for you in production, but isn’t set in preview—for example, a value that’s filled from the Messaging Session object when your agent is live on a Messaging channel. To track variable values throughout the session, you can still use the Variables tab in the bottom panel.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Setup for AI agents is available on the desktop site.

**When:** This change is available starting the week of June 15, 2026.

**How:** To set variables before you start a preview conversation, open the Context Variables tab and specify values for any variables.

![The preview panel in Agentforce Builder open to the Context Variable tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/agentforce_preview_context.png)

When you start a preview conversation, the view switches from the Context Variables tab to the Summary tab, where you see the Interaction Summary of your agent’s behavior. You can switch between the tabs at any time.

#### See Also

- [_Salesforce Help_: Test Your Agent in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&language=en_US)