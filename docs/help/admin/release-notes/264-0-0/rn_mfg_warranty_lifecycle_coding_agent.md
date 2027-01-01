---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb05fad91a63c50aef36d38e97df78a8cdae3cd3ce1c966e103f3061d2b52120
title: Set Up Warranty Lifecycle Management with a Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mfg_warranty_lifecycle_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_warranty_lifecycle_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26ac5acf487dfe022024937ec30cda2fdbaeeae7fb4dd39f6c41bde042a9bd46
description: Configure Warranty Lifecycle Management in a new org by describing what you need to a coding agent instead of clicking through Setup. The assistant enables the feature, assigns the permission sets, and builds the warranty foundation in one conversation. It proposes each change for you to confirm and flags any step it can't complete.
products:
  - Cross Cloud
release: "264"
---
# Set Up Warranty Lifecycle Management with a Coding Agent

Configure Warranty Lifecycle Management in a new org by describing what you need to a coding agent instead of clicking through Setup. The assistant enables the feature, assigns the permission sets, and builds the warranty foundation in one conversation. It proposes each change for you to confirm and flags any step it can't complete.

**Where:** This change applies to Manufacturing Cloud. The skill runs from an AI coding assistant, such as Claude Code or Agentforce Vibes, that connects to your org through the Salesforce Hosted MCP Server. For Salesforce Hosted MCP Server usage, see [http://sfdc.co/usage\_headless](http://sfdc.co/usage_headless).

**Who:** Salesforce admins with the Customize Application permission. The assistant asks which users receive the Warranty Lifecycle Management, Claims Management, and OmniStudio permission sets, and assigns Warranty Management for Experience Cloud to the dealer partners who submit claims through the portal.

**Why:** Setting up Warranty Lifecycle Management manually means working through many Setup pages and permission screens, where a missed step or a wrong value often surfaces only later, when a claim fails. Describing the outcome to a coding assistant turns that into one guided conversation, so your warranty foundation is complete and consistent before anyone files a claim.

**How:** From an AI coding assistant connected to your org through the Salesforce Hosted MCP Server, describe your goal. For example: "We manufacture marine generators and work with distributor partners on warranty claims. Set up our warranty program." The assistant applies the matching skill, shows the plan, and completes enablement, permission assignment, code sets, and warranty terms, prompting you to confirm values and which user receives the permission sets. If a step isn't available through the assistant, the assistant tells you what to finish in Setup.