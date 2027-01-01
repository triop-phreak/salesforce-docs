---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0424cd652a506b0287bc28a76de66861d965fe7aa6084fe61cd1e5f088bcf738
title: Plan, Build, Edit, and Summarize Flows with Improved AI in Flow Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_ai_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_ai_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e8d35106b0f1d3b509a05175cf11d44d38253587ea1ffcb579b221277c73768
description: Build and update flows with greater control using conversational AI in Flow Builder. Discuss your requirements directly with AI, review the proposed implementation plan, and approve it before AI makes any changes. AI asks clarifying follow-up questions to gather details for complex logic, so requirements become flows with higher accuracy. Previously, AI generated flows immediately from an initial prompt without clarifying requirements. When you edit a flow, AI produces a change summary with links to the elements it changed, so you can inspect and verify changes.
products:
  - Cross Cloud
release: "264"
---
# Plan, Build, Edit, and Summarize Flows with Improved AI in Flow Builder (Beta)

Build and update flows with greater control using conversational AI in Flow Builder. Discuss your requirements directly with AI, review the proposed implementation plan, and approve it before AI makes any changes. AI asks clarifying follow-up questions to gather details for complex logic, so requirements become flows with higher accuracy. Previously, AI generated flows immediately from an initial prompt without clarifying requirements. When you edit a flow, AI produces a change summary with links to the elements it changed, so you can inspect and verify changes.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. Verify Agentforce 1 editions feature availability with your Salesforce account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note AI in Flow Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Building and managing flows with AI in Flow Builder is available for standard use at no additional cost during the beta. To help ensure platform stability and fair access for all customers, high-volume usage is subject to future fair use policies. Salesforce will provide at least thirty (30) days' advance notice before introducing any usage limits or consumption pricing for high-volume usage.

**When:** This change is available on a rolling basis starting on November 12, 2026. Most customers see the change starting the week of November 16, 2026.

**Why:** Improved AI helps you get from an idea to a working flow. In Flow Builder, you chat with the flow AI agent, and it guides you through each stage. Here are the improvements over the previous version, Flow Automation Agent (Beta).

- Plan before you build: When you enter your initial prompt in the New Automation window, Flow Builder opens in plan mode instead of building the flow. In plan mode, you work out your requirements with the flow AI agent. The canvas and Flow Builder button bar appear after AI builds the flow as a draft flow.
- Interactive planning: AI asks clarifying follow-up questions to gather necessary details for complex logic.
- Implementation plan: Before AI builds or changes a flow, it shows you an implementation plan. Accept the plan to create the flow, or keep editing it with the Flow AI Agent panel.
- Better accuracy: AI translates complex requirements into flows with higher precision.
- Easier to find: The Ask button, a sparkle icon labeled **Ask**, replaces the Astro icon and opens the Flow AI Agent panel.
- Quick decisions: In the Flow AI Agent panel, AI shows buttons so you can confirm or update plans before it changes anything.
- Stop control: After you submit a prompt, a stop button appears until AI responds. Click it to interrupt the AI.
- Custom layout: The Flow AI Agent panel aligns to the edge of the canvas by default. When you open an element property editor, the panel moves next to it, even if you resize the editor. Drag the Flow AI Agent panel to move it.
- Faster reviews: When you edit a flow, AI produces a change summary after each change, with links to the elements it changed. Click a link to open that element's property editor and check the change.
- Less setup: The Agentforce flow automation (Beta) setting is no longer required, so we removed it from Process Automation Settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Starting November 16, 2026, AI is temporarily unavailable in the Flow Builder debugger while we make improvements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note PII masking is disabled for calls that the flow AI agent makes to the LLM Gateway. Prompts sent to the LLM aren't masked for personally identifiable information.

**How:** In Setup, turn on **Einstein generative AI** and **Headless 360 MCP Server (Beta)**. Then, in the flows list view in Setup or the Automation app, click **New Flow** or **New**. Click **Get Started**.

![Flow type selection window with the Get Started button highlighted in the AI section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_ai_flow_builder_get_started.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note In newly created sandboxes, it can take up to 24 hours before you can use AI in Flow Builder.

Describe the flow that you want the flow AI agent to build and click **Draft with AI (Beta)**.

![Window where you write instructions for the AI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_ai_flow_builder_instructions.png)

Flow Builder opens to the Flow AI Agent panel, where you can work out the details. Review and confirm the implementation plan, and AI builds the flow.

![Flow Builder is open without a flow or canvas and the Flow AI Agent panel is open.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_ai_flow_builder_open.png)

After AI builds the flow, edit it or ask for a summary in the Flow AI Agent panel.

![Flow Builder with a record-triggered flow on the canvas and the Flow AI Agent panel open. The panel shows a drafted plan with the Update Flow and Edit Plan buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_ai_flow_builder_created_flow.png)

Edit the flow and see links to the changed elements in the flow AI agent's change summary.

![The Flow AI Agent panel shows the change summary and links to the changed elements.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_ai_flow_builder_edit.png)

Always test your flow before you activate it.

To reopen the Flow AI Agent panel, click **Ask** in the Flow Builder button bar.

#### See Also

- [_Salesforce Help_: Plan, Draft, Edit, and Summarize Flows with AI (Beta)](https://help.salesforce.com/s/articleView?id=service.flow_build_let_einstein_help_you_build_flows.htm&type=5&language=en_US)