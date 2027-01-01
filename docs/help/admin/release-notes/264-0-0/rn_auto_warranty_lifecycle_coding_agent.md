---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8e040d339b80dc92bd4d3c9dc32619e8b2465624643346c017af2968e1814ad
title: Set Up Warranty Lifecycle Management with a Coding Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_warranty_lifecycle_coding_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_warranty_lifecycle_coding_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c35702abbfc9451485cde0317649e512c0b9769993aae4ac31e7a064ff3a6ea8
description: Describe the warranty foundation you need instead of clicking through Setup. The assistant enables the feature, assigns permissions, and creates code sets and warranty terms. Registering a sold unit, filing a claim, and approving a claim can be separate requests in a new conversation, not part of this foundation setup.
products:
  - Cross Cloud
release: "264"
---
# Set Up Warranty Lifecycle Management with a Coding Agent

Describe the warranty foundation you need instead of clicking through Setup. The assistant enables the feature, assigns permissions, and creates code sets and warranty terms. Registering a sold unit, filing a claim, and approving a claim can be separate requests in a new conversation, not part of this foundation setup.

**Where:** This change applies to Agentforce Automotive. The skill runs from an AI coding assistant, such as Claude Code or Agentforce Vibes, that connects to your org through the Salesforce Hosted MCP Server. For Salesforce Hosted MCP Server usage, see [http://sfdc.co/usage\_headless](http://sfdc.co/usage_headless).

**Who:** Salesforce admins with the Customize Application permission who set up warranty for an organization. The assistant asks which user receives the warranty, claims, and OmniStudio permission sets. This setup is for admins; it isn't an end-user guide for claims adjudicators.

**Why:**

Warranty Lifecycle Management needs a reusable foundation—turning on the feature, creating code sets, and defining warranty terms—before anyone registers a unit or files a claim. The coding assistant builds that foundation in one conversation:

- Enable Warranty Lifecycle Management, which also brings up the OmniStudio runtime the claims record page uses, and assigns the warranty, claims, and OmniStudio permission sets.
- Add foundational data.
    - Create fault, labor, and optional expense code sets and the code set relationship, with the assistant proposing values for you to confirm or change.
    - Create warranty terms, coverages, and product warranty terms to complete the warranty foundation.

Registering a sold unit, filing a dealer claim, and approving a claim are separate skills. Start a new conversation for those jobs.

**How:** From an AI coding assistant connected to your org through the Salesforce Hosted MCP Server, describe your goal. For example: “We manufacture vehicles and work with dealers. Set up a warranty in this org.” The assistant applies the matching skill, shows the plan, and completes feature activation, permission assignment, code sets, and warranty terms, prompting you to confirm values and which user receives the permission sets. If a step isn't available through the assistant, the assistant tells you what to finish in Setup. To register a sold unit, file a dealer claim, or approve a claim, start a new conversation and describe that job.