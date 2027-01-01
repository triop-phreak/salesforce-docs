---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d15ecc98784bbf10a04799eb1b5f226637f65791f5813434bcb6bfc2030494e9
title: Set Up Product Configuration Rules Conversationally with an AI Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_revenue_setup_config_rules_with_ai_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_revenue_setup_config_rules_with_ai_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa29c92bd93edb0125cf2026c898e86c694c09b052538667ac9a9d99314ea46b
description: Author product configuration rules on a standalone product by describing what you want in plain language. An AI agent writes, validates, and activates each rule for you in CML Editor so reps configure and sell your products correctly.
release: "264"
---
# Set Up Product Configuration Rules Conversationally with an AI Agent (Beta)

Author product configuration rules on a standalone product by describing what you want in plain language. An AI agent writes, validates, and activates each rule for you in CML Editor so reps configure and sell your products correctly.

**Where:** This change applies to Lightning Experience in Revenue Cloud, formerly Revenue Cloud, with the Revenue Cloud Advanced license. The Constraint Rules Engine isn't available in Government Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

**How:** Confirm that your org has Revenue Cloud and the Constraint Rules Engine turned on, that the product and its attributes are in the catalog, and that you set up pricing. Install Salesforce CLI and connect your AI agent to your org as an authenticated admin user. Then describe the rules that you want in plain language and approve the agent's proposed rules when it prompts you.