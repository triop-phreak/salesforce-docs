---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26d523ae5e42109168b7dcbf1bda35d8c68d38dcf7a0298fa48946d2024c8a71
title: Update Your Custom Components for Use in Setup with Agentforce (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_lwc_aura_ai_descriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_aura_ai_descriptions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57c67492fb0d19c5f1a55ac5a7a7d3dea8aa06de23e6c71c8d96ae333fe77052
description: Make your custom Aura and Lightning web components accessible to Agentforce in Setup by adding AI-related component and property descriptions to their js-meta.xml and .design files. AI component and property descriptions are used only in orgs that have Setup with Agentforce (beta) enabled.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Update Your Custom Components for Use in Setup with Agentforce (Beta)

Make your custom Aura and Lightning web components accessible to Agentforce in Setup by adding AI-related component and property descriptions to their js-meta.xml and .design files. AI component and property descriptions are used only in orgs that have Setup with Agentforce (beta) enabled.

**Where:** This feature is available in Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Setup with Agentforce is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available starting in early January 2026.

**Why:** When Setup with Agentforce is enabled, the Setup agent can recommend custom components when creating a Lightning record page from a user utterance. For the Setup agent to successfully analyze whether your custom component fits the requirements for it to be included on the suggested record page, the component must contain an AI-related description of what it does and descriptions of its properties.

**How:** For detailed instructions, see the [Lightning Web Components Developer Guide](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-agentforce.html) or the [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_config_for_app_builder_design_files.htm).

#### See Also

- [Streamline Administrative Tasks with Setup with Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_setup_with_agentforce_beta.htm&release=260&type=5 "Salesforce’s new agent-driven Setup experience integrates Setup with an AI assistant to simplify administrative tasks. Chat with the agent to issue commands or ask questions by using natural language. The agent makes activities like creating objects and flows, managing user access, and troubleshooting formulas more intuitive and efficient, reducing navigation and clicks.")
- [_Salesforce Help_: Setup with Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US)