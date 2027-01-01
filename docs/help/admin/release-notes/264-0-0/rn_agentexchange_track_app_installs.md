---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aceee34a740a58134c1fe36e00208e01b43a0dbefdf535755264c43b88d43265
title: Install AgentExchange Apps Without Leaving Your Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_track_app_installs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_track_app_installs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdb9c6380f5949c95c6e510286772b7c615ec1c27fbeafb2d11450a1535914c3
description: Install one or several apps from AgentExchange at once, directly inside Agentforce Builder. A progress strip tracks each install's status in the background, and you can dock it, expand it, or check it from anywhere in the builder while you keep working on your agent. A notification confirms when each install finishes and lets you know when its actions, subagents, agents, MCP Servers are ready to use.
products:
  - Cross Cloud
release: "264"
---
# Install AgentExchange Apps Without Leaving Your Workflow

Install one or several apps from AgentExchange at once, directly inside Agentforce Builder. A progress strip tracks each install's status in the background, and you can dock it, expand it, or check it from anywhere in the builder while you keep working on your agent. A notification confirms when each install finishes and lets you know when its actions, subagents, agents, MCP Servers are ready to use.

**Where:** This change is available in Agentforce Builder and Agentforce Registry for free and free-trial AgentExchange listings in non-production orgs.

**Who:** This change impacts Agentforce Builder users who have permission to install apps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** To browse and install an app from AgentExchange, from the App Launcher, find and select Agentforce Studio, and then open your agent. To browse subagents, from Explorer, click the **+** icon. To browse actions, from Explorer, select a subagent, then click the **+** icon. Select **Add** from Asset Library, then **Browse AgentExchange** (1).

![Subagents panel showing the Browse AgentExchange list of subagents available to install](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_from_agent_builder_browse_app.png)

Click **Install App for All Users** (2) to start installation. A progress strip tracks the installation in the background, and a notification lets you know when the app's agents, subagents, or actions are ready to use.

![Install dialog for an action's associated app, with the Install App for All Users button called out as step 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_from_agent_builder_install_app.png)