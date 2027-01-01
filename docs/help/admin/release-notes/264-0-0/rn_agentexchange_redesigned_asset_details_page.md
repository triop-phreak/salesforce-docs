---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 880fe23208982d3f30274f9e2edf45a32351db07661b0ebca7af635294efffb5
title: Review Agentforce Assets and Their Apps on Redesigned Details Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_redesigned_asset_details_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_redesigned_asset_details_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3750099275c6739f611d9e7feb9fa218f9f8d0cd435e772257d71626f9987847
description: Review what a subagent, action, MCP server tool, or MCP server does before you install its app. Each details page shows the app that the asset is part of, along with the app's rating, publisher, version, and pricing. Subagent details pages list actions by type, such as Apex, Flows, and Prompt Templates, while action, MCP server tool, and MCP server details pages summarize the asset's type. From any details page, open the app's details to see everything else the app contains.
products:
  - Cross Cloud
release: "264"
---
# Review Agentforce Assets and Their Apps on Redesigned Details Pages

Review what a subagent, action, MCP server tool, or MCP server does before you install its app. Each details page shows the app that the asset is part of, along with the app's rating, publisher, version, and pricing. Subagent details pages list actions by type, such as Apex, Flows, and Prompt Templates, while action, MCP server tool, and MCP server details pages summarize the asset's type. From any details page, open the app's details to see everything else the app contains.

**Where:** These changes apply to AgentExchange within Agentforce Builder and Agentforce Registry.

**How:** On a subagent's details page, select a tab under **Actions in This Subagent** (1) to see the actions of that type. On the right panel, review the app name, rating, publisher, version, and pricing, and then click **View App Details** (2) to see what else the app contains.

![Subagent details page that shows separate tabs for action types and the View App Details button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_afbuilder_subagents.png)

On the action or MCP server tool's details page, view the contents summary (3) to get details about the action type and the app that the MCP server tool is part of. The right panel shows the same app details as on a subagent's details page. Click **View App Details** (4) to see what else the app contains.

![The action details page that shows the Action Contents Summary and the View App Details button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_afbuilder_actions.png)

On the MCP server details page, the **MCP Server Contents Summary** (5) section shows the app that the MCP server is part of and the MCP server tools associated with the MCP server. The right panel shows the same app details as on a subagent, action, or MCP server tool details page. Click **View App Details** (6) to see what else the app contains.

![The MCP server details page, with the MCP Server Contents Summary table and the View App Details button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_mcpserver_details_page.png)

#### See Also

- [Application Installation Guide: _Access AgentExchange from Agentforce Builder_](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-discover-agentforce-assets.html)
- [Application Installation Guide: _Access AgentExchange from Agentforce Registry_](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentexchange-from-agentforce-registry.html)